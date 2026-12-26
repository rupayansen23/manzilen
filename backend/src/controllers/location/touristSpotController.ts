import type{ Request, Response } from "express";
import prisma from "../../config/sqlConnect.js";
import { slugify } from "../../services/slugify.js";
import { getPagination, handleError } from "../../services/haandleError.js";
import { uploadLocationImage, removeCloudinaryImage } from "../../services/locationImage.js";

const cityInclude = {
    city: {
        select: {
            id: true,
            name: true,
            slug: true,
            state: { select: { id: true, name: true, slug: true } },
        },
    },
};

// POST /tourist-spots
export const createTouristSpot = async (req: Request, res: Response) => {
    let uploaded: string | undefined;
    try {
        const { name, slug, cityId, description } = req.body ?? {};
        if (!name?.trim() || !cityId) {
            return res.status(400).json({ success: false, message: "name and cityId are required" });
        }

        const city = await prisma.city.findUnique({ where: { id: cityId } });
        if (!city) {
            return res.status(404).json({ success: false, message: "City not found" });
        }

        if (req.file) uploaded = await uploadLocationImage(req.file, "tourist-spots");

        const spot = await prisma.touristSpot.create({
            data: {
                name: name.trim(),
                slug: slugify(slug?.trim() || name),
                cityId,
                image: uploaded ?? null,
                description: description?.trim() || null,
            },
            include: cityInclude,
        });
        return res.status(201).json({ success: true, data: spot });
    } catch (err) {
        await removeCloudinaryImage(uploaded); // DB write failed: don't leave an orphan upload
        return handleError(res, err, "Tourist spot");
    }
};

// GET /tourist-spots?cityId=&stateId=&search=&page=&limit=
export const getTouristSpots = async (req: Request, res: Response) => {
    try {
        const { page, limit, skip } = getPagination(req.query);
        const { cityId, stateId, search } = req.query;

        const where = {
            ...(cityId && { cityId: String(cityId) }),
            ...(stateId && { city: { stateId: String(stateId) } }),
            ...(search && {
                name: { contains: String(search), mode: "insensitive" as const },
            }),
        };

        const [items, total] = await Promise.all([
            prisma.touristSpot.findMany({
                where,
                skip,
                take: limit,
                orderBy: { name: "asc" },
                include: {
                    ...cityInclude,
                    _count: { select: { products: true } },
                },
            }),
            prisma.touristSpot.count({ where }),
        ]);

        return res.json({
            success: true,
            data: items,
            meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
        });
    } catch (err) {
        return handleError(res, err, "Tourist spot");
    }
};

// GET /tourist-spots/:id
export const getTouristSpotById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params as { id: string };
        const spot = await prisma.touristSpot.findUnique({
            where: { id },
            include: cityInclude,
        });
        if (!spot) {
            return res
                .status(404)
                .json({ success: false, message: "Tourist spot not found" });
        }
        return res.json({ success: true, data: spot });
    } catch (err) {
        return handleError(res, err, "Tourist spot");
    }
};

// PATCH /tourist-spots/:id
export const updateTouristSpot = async (req: Request, res: Response) => {
    let uploaded: string | undefined;
    try {
        const { id } = req.params as { id: string };
        const { name, slug, cityId, description } = req.body ?? {};

        if (name !== undefined && !name.trim()) {
            return res.status(400).json({ success: false, message: "name cannot be empty" });
        }

        if (cityId) {
            const city = await prisma.city.findUnique({ where: { id: cityId } });
            if (!city) {
                return res.status(404).json({ success: false, message: "City not found" });
            }
        }

        const existing = await prisma.touristSpot.findUnique({ where: { id }, select: { image: true } });
        if (!existing) {
            return res.status(404).json({ success: false, message: "Tourist spot not found" });
        }

        if (req.file) uploaded = await uploadLocationImage(req.file, "tourist-spots");

        const spot = await prisma.touristSpot.update({
            where: { id },
            data: {
                ...(name !== undefined && { name: name.trim() }),
                ...(slug?.trim() && { slug: slugify(slug) }),
                ...(cityId !== undefined && { cityId }),
                ...(uploaded && { image: uploaded }),
                ...(description !== undefined && { description: description.trim() || null }),
            },
            include: cityInclude,
        });

        if (uploaded) await removeCloudinaryImage(existing.image); // replaced: delete the old file
        return res.json({ success: true, data: spot });
    } catch (err) {
        await removeCloudinaryImage(uploaded); // DB write failed: don't leave an orphan upload
        return handleError(res, err, "Tourist spot");
    }
};

// DELETE /tourist-spots/:id
// ProductTouristSpot rows cascade-delete automatically.
export const deleteTouristSpot = async (req: Request, res: Response) => {
    try {
        const { id } = req.params as { id: string };

        const existing = await prisma.touristSpot.findUnique({ where: { id }, select: { image: true } });
        await prisma.touristSpot.delete({ where: { id } });
        await removeCloudinaryImage(existing?.image);
        return res.json({ success: true, message: "Tourist spot deleted" });
    } catch (err) {
        return handleError(res, err, "Tourist spot");
    }
};