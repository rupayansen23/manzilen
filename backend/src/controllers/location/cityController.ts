import type { Request, Response } from "express";
import prisma from "../../config/sqlConnect.js";
import { slugify } from "../../services/slugify.js";
import { handleError, getPagination} from "../../services/haandleError.js";
import { uploadLocationImage, removeCloudinaryImage } from "../../services/locationImage.js";

// POST /cities
export const createCity = async (req: Request, res: Response) => {
    let uploaded: string | undefined;
    try {
        const { name, slug, stateId, description } = req.body ?? {};
        if (!name?.trim() || !stateId) {
            return res.status(400).json({ success: false, message: "name and stateId are required" });
        }

        const state = await prisma.state.findUnique({ where: { id: stateId } });
        if (!state) {
            return res.status(404).json({ success: false, message: "State not found" });
        }

        if (req.file) uploaded = await uploadLocationImage(req.file, "cities");

        const city = await prisma.city.create({
            data: {
                name: name.trim(),
                slug: slugify(slug?.trim() || name),
                stateId,
                image: uploaded ?? null,
                description: description?.trim() || null,
            },
            include: { state: { select: { id: true, name: true, slug: true } } },
        });
        return res.status(201).json({ success: true, data: city });
    } catch (err) {
        await removeCloudinaryImage(uploaded); // DB write failed: don't leave an orphan upload
        return handleError(res, err, "City");
    }
};

// GET /cities?stateId=&stateSlug=&search=&page=&limit=
export const getCities = async (req: Request, res: Response) => {
    try {
        const { page, limit, skip } = getPagination(req.query);
        const { stateId, stateSlug, search } = req.query;

        const where = {
            ...(stateId && { stateId: String(stateId) }),
            ...(stateSlug && { state: { slug: String(stateSlug) } }),
            ...(search && {
                name: { contains: String(search), mode: "insensitive" as const },
            }),
        };

        const [items, total] = await Promise.all([
            prisma.city.findMany({
                where,
                skip,
                take: limit,
                orderBy: { name: "asc" },
                include: {
                    state: { select: { id: true, name: true, slug: true } },
                    _count: { select: { spots: true, products: true } },
                },
            }),
            prisma.city.count({ where }),
        ]);

        return res.json({
            success: true,
            data: items,
            meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
        });
    } catch (err) {
        return handleError(res, err, "City");
    }
};

// GET /cities/:id
export const getCityById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params as { id: string };
        const city = await prisma.city.findUnique({
            where: { id },
            include: {
                state: { select: { id: true, name: true, slug: true } },
                spots: { orderBy: { name: "asc" } },
            },
        });
        if (!city) {
            return res.status(404).json({ success: false, message: "City not found" });
        }
        return res.json({ success: true, data: city });
    } catch (err) {
        return handleError(res, err, "City");
    }
};

// GET /states/:stateSlug/cities/:citySlug  (slug is only unique per state)
export const getCityBySlug = async (req: Request, res: Response) => {
    try {
        const { stateSlug, citySlug } = req.params as {
            stateSlug: string;
            citySlug: string;
        };
        const city = await prisma.city.findFirst({
            where: { slug: citySlug, state: { slug: stateSlug } },
            include: {
                state: { select: { id: true, name: true, slug: true } },
                spots: { orderBy: { name: "asc" } },
            },
        });
        if (!city) {
            return res.status(404).json({ success: false, message: "City not found" });
        }
        return res.json({ success: true, data: city });
    } catch (err) {
        return handleError(res, err, "City");
    }
};

// PATCH /cities/:id
export const updateCity = async (req: Request, res: Response) => {
    let uploaded: string | undefined;
    try {
        const { id } = req.params as { id: string };
        const { name, slug, stateId, description } = req.body ?? {};

        if (name !== undefined && !name.trim()) {
            return res.status(400).json({ success: false, message: "name cannot be empty" });
        }

        if (stateId) {
            const state = await prisma.state.findUnique({ where: { id: stateId } });
            if (!state) {
                return res.status(404).json({ success: false, message: "State not found" });
            }
        }

        const existing = await prisma.city.findUnique({ where: { id }, select: { image: true } });
        if (!existing) {
            return res.status(404).json({ success: false, message: "City not found" });
        }

        if (req.file) uploaded = await uploadLocationImage(req.file, "cities");

        const city = await prisma.city.update({
            where: { id },
            data: {
                ...(name !== undefined && { name: name.trim() }),
                ...(slug?.trim() && { slug: slugify(slug) }),
                ...(stateId !== undefined && { stateId }),
                ...(uploaded && { image: uploaded }),
                ...(description !== undefined && { description: description.trim() || null }),
            },
        });

        if (uploaded) await removeCloudinaryImage(existing.image); // replaced: delete the old file
        return res.json({ success: true, data: city });
    } catch (err) {
        await removeCloudinaryImage(uploaded); // DB write failed: don't leave an orphan upload
        return handleError(res, err, "City");
    }
};

// DELETE /cities/:id
// TouristSpot.cityId is onDelete: Restrict, so a city with spots cannot be deleted.
export const deleteCity = async (req: Request, res: Response) => {
    try {
        const { id } = req.params as { id: string };
        const spotCount = await prisma.touristSpot.count({ where: { cityId: id } });
        if (spotCount > 0) {
            return res.status(409).json({
                success: false,
                message: `Cannot delete: city has ${spotCount} tourist spot(s). Delete or move them first.`,
            });
        }

        const existing = await prisma.city.findUnique({ where: { id }, select: { image: true } });
        await prisma.city.delete({ where: { id } });
        await removeCloudinaryImage(existing?.image);
        return res.json({ success: true, message: "City deleted" });
    } catch (err) {
        return handleError(res, err, "City");
    }
};

export const getCitiesByStateSlug = async (
    req: Request<{ stateSlug: string }>,
    res: Response,
) => {
    try {
        const stateSlug = req.params.stateSlug.trim().toLowerCase();
        console.log("Hii");

        const state = await prisma.state.findUnique({
            where: { slug: stateSlug },
            select: {
                id: true,
                name: true,
                slug: true,
                image: true,
                cities: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                        image: true,
                        description: true,
                    },
                    orderBy: { name: "asc" },
                },
            },
        });

        console.log(state);

        if (!state) {
            return res.status(404).json({ success: false, message: "State not found" });
        }

        const { cities, ...stateInfo } = state;

        return res.status(200).json({
            success: true,
            data: { state: stateInfo, cities },
        });
    } catch (error) {
        console.error("getCitiesByStateSlug failed:", error);
        return res.status(500).json({ success: false, message: "Failed to fetch cities" });
    }
};

export const getProductsByCity = async (
    req: Request<{ stateSlug: string; citySlug: string }>,
    res: Response,
) => {
    try {
        const stateSlug = req.params.stateSlug.trim().toLowerCase();
        const citySlug = req.params.citySlug.trim().toLowerCase();
        console.log("Hello city");

        const city = await prisma.city.findFirst({
            where: { slug: citySlug, state: { slug: stateSlug } },
            select: {
                id: true,
                name: true,
                slug: true,
                image: true,
                description: true,
                state: { select: { name: true, slug: true } },
                products: {
                    orderBy: [{ isPrimary: "desc" }, { order: "asc" }],
                    select: {
                        product: {
                            select: {
                                id: true,
                                title: true,
                                subtitle: true,
                                heroImage: true,
                                durationDays: true,
                                packagePrice: true,
                                offerPrice: true,
                                isQuickGetaway: true,
                                gallery: { select: { photo1: true, photo2: true, photo3: true, photo4: true } },
                            },
                        },
                    },
                },
            },
        });

        if (!city) {
            return res.status(404).json({ success: false, message: "City not found" });
        }

        const { products: links, ...cityInfo } = city;

        const products = links.map(({ product: { gallery, packagePrice, offerPrice, ...rest } }) => ({
            ...rest,
            packagePrice: Number(packagePrice), // Decimal -> number
            offerPrice: offerPrice == null ? null : Number(offerPrice),
            images: gallery
                ? [gallery.photo1, gallery.photo2, gallery.photo3, gallery.photo4].filter(Boolean)
                : [],
        }));

        return res.status(200).json({ success: true, data: { city: cityInfo, products } });
    } catch (error) {
        console.error("getProductsByCity failed:", error);
        return res.status(500).json({ success: false, message: "Failed to fetch trips" });
    }
};