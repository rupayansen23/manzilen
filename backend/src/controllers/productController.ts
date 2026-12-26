import type { Request, Response } from 'express';
import { Prisma, InclusionType } from '../generated/prisma/index.js';
import prisma from '../config/sqlConnect.js';
import crypto from 'crypto';
import { uploadFileToCloudinary, deleteFromCloudinary, } from '../services/cloudinary.js';
import { formatProduct } from '../services/formatProduct.js';

// ---------- Types ----------
interface DayInput {
    dayNumber: number;
    description: string;
    imageIndex: number | null; // index into files.dayImages, null = no image
}

interface DepartureInput {
    startDate: string;
    endDate: string;
    availableSeats: number;
    totalSeats: number;
}

interface InclusionInput {
    category: InclusionType;
    title: string;
    description?: string;
}

// One selected state / city / tourist spot. Array position = display order.
interface LocationInput {
    id: string;
    isPrimary: boolean; // only used for states and cities
}
type RawLocation = string | { id?: string; isPrimary?: boolean };

interface ParsedLocations {
    states?: LocationInput[];
    cities?: LocationInput[];
    touristSpots?: LocationInput[];
}

// Gallery rules: every product needs 3 or 4 slider photos
const MIN_GALLERY_PHOTOS = 3;
const MAX_GALLERY_PHOTOS = 4;

// true  = every selected city must belong to a selected state, and every selected
//         tourist spot must belong to a selected city (keeps product data consistent)
// false = no cross-checking, any combination is accepted
const ENFORCE_LOCATION_HIERARCHY = true;

// multipart fields arrive as strings; JSON fields must be parsed
const parseJsonField = <T>(value: unknown, fallback: T): T => {
    if (value === undefined || value === null || value === '') return fallback;
    if (typeof value !== 'string') return value as T;
    return JSON.parse(value) as T;
};

const randomId = (prefix: string) =>
    `${prefix}-${crypto.randomBytes(16).toString('hex')}`;

// ---------------------------------------------------------------
// Locations (states / cities / tourist spots)
//
// Multipart JSON fields, same style as days / departureDates / inclusions:
//   states        = [{"id":"<stateId>","isPrimary":true}, {"id":"<stateId2>"}]
//   cities        = [{"id":"<cityId>","isPrimary":true}]
//   touristSpots  = [{"id":"<spotId>"}, {"id":"<spotId2>"}]      (plain id strings also work)
// - array position becomes `order`
// - if nobody is marked isPrimary, the first state / city becomes primary
// - on UPDATE, a field that is not sent is left untouched; sending [] clears it
// ---------------------------------------------------------------
const parseLocationList = (
    raw: unknown,
    label: string,
    allowPrimary: boolean,
): { list: LocationInput[] } | { error: string } => {
    let parsed: unknown;
    try {
        parsed = parseJsonField<unknown>(raw, []);
    } catch {
        return { error: `Invalid JSON in ${label}.` };
    }
    if (!Array.isArray(parsed)) return { error: `${label} must be an array.` };

    const list: LocationInput[] = [];
    for (const item of parsed as RawLocation[]) {
        const id = typeof item === 'string' ? item : item?.id;
        if (typeof id !== 'string' || !id.trim()) {
            return { error: `Each item in ${label} needs an id.` };
        }
        list.push({
            id: id.trim(),
            isPrimary: allowPrimary && typeof item === 'object' && item?.isPrimary === true,
        });
    }

    if (new Set(list.map((l) => l.id)).size !== list.length) {
        return { error: `Duplicate entries in ${label}.` };
    }
    if (list.filter((l) => l.isPrimary).length > 1) {
        return { error: `Only one item in ${label} can be primary.` };
    }
    return { list };
};

const parseLocations = (body: any): ParsedLocations | { error: string } => {
    const out: ParsedLocations = {};
    const fields = [
        ['states', 'states', true],
        ['cities', 'cities', true],
        ['touristSpots', 'touristSpots', false],
    ] as const;

    for (const [key, label, allowPrimary] of fields) {
        if (body[key] === undefined) continue; // not sent
        const result = parseLocationList(body[key], label, allowPrimary);
        if ('error' in result) return result;
        out[key] = result.list;
    }
    return out;
};

// Checks the ids exist and (optionally) that states > cities > spots are consistent.
// `current` = what the product already has (empty for a new product); lists that were
// not sent fall back to it, so changing only the states is still checked against the cities.
const validateLocations = async (
    input: ParsedLocations,
    current: { stateIds: string[]; cityIds: string[]; spotIds: string[] },
): Promise<string | null> => {
    const stateIds = input.states?.map((l) => l.id) ?? current.stateIds;
    const cityIds = input.cities?.map((l) => l.id) ?? current.cityIds;
    const spotIds = input.touristSpots?.map((l) => l.id) ?? current.spotIds;

    const [stateRows, cityRows, spotRows] = await Promise.all([
        prisma.state.findMany({ where: { id: { in: stateIds } }, select: { id: true } }),
        prisma.city.findMany({ where: { id: { in: cityIds } }, select: { id: true, stateId: true } }),
        prisma.touristSpot.findMany({ where: { id: { in: spotIds } }, select: { id: true, cityId: true } }),
    ]);

    if (stateRows.length !== stateIds.length) return 'One or more selected states do not exist.';
    if (cityRows.length !== cityIds.length) return 'One or more selected cities do not exist.';
    if (spotRows.length !== spotIds.length) return 'One or more selected tourist spots do not exist.';

    if (ENFORCE_LOCATION_HIERARCHY) {
        const stateSet = new Set(stateIds);
        const citySet = new Set(cityIds);
        if (cityRows.some((c) => !stateSet.has(c.stateId))) {
            return 'Every selected city must belong to one of the selected states.';
        }
        if (spotRows.some((s) => !citySet.has(s.cityId))) {
            return 'Every selected tourist spot must belong to one of the selected cities.';
        }
    }
    return null;
};

// first item is primary unless another one was flagged
const withPrimary = (list: LocationInput[]) => {
    const found = list.findIndex((l) => l.isPrimary);
    const primaryIndex = found === -1 ? 0 : found;
    return list.map((l, i) => ({ ...l, isPrimary: i === primaryIndex }));
};

const toStateData = (list: LocationInput[]) =>
    withPrimary(list).map((l, order) => ({ stateId: l.id, order, isPrimary: l.isPrimary }));

const toCityData = (list: LocationInput[]) =>
    withPrimary(list).map((l, order) => ({ cityId: l.id, order, isPrimary: l.isPrimary }));

const toSpotData = (list: LocationInput[]) =>
    list.map((l, order) => ({ touristSpotId: l.id, order }));

// Include block for detail / create / update responses
const locationInclude = {
    states: {
        orderBy: { order: 'asc' },
        include: { state: { select: { id: true, name: true, slug: true, image: true } } },
    },
    cities: {
        orderBy: { order: 'asc' },
        include: { city: { select: { id: true, name: true, slug: true, image: true, stateId: true } } },
    },
    touristSpots: {
        orderBy: { order: 'asc' },
        include: { touristSpot: { select: { id: true, name: true, slug: true, image: true, cityId: true } } },
    },
} satisfies Prisma.ProductInclude;

type ProductWithLocations = Prisma.ProductGetPayload<{ include: typeof locationInclude }>;

// join rows -> flat objects the frontend can use directly
const flattenLocations = (p: ProductWithLocations) => ({
    states: p.states.map((x) => ({ ...x.state, order: x.order, isPrimary: x.isPrimary })),
    cities: p.cities.map((x) => ({ ...x.city, order: x.order, isPrimary: x.isPrimary })),
    touristSpots: p.touristSpots.map((x) => ({ ...x.touristSpot, order: x.order })),
});

// Optional list filters: ?stateId= &stateSlug= &cityId= &citySlug= &touristSpotId=
const buildLocationFilter = (query: Request['query']): Prisma.ProductWhereInput => {
    const str = (v: unknown) => (typeof v === 'string' && v ? v : undefined);
    const stateId = str(query.stateId);
    const stateSlug = str(query.stateSlug);
    const cityId = str(query.cityId);
    const citySlug = str(query.citySlug);
    const touristSpotId = str(query.touristSpotId);

    const and: Prisma.ProductWhereInput[] = [];
    if (stateId) and.push({ states: { some: { stateId } } });
    if (stateSlug) and.push({ states: { some: { state: { slug: stateSlug } } } });
    if (cityId) and.push({ cities: { some: { cityId } } });
    if (citySlug) and.push({ cities: { some: { city: { slug: citySlug } } } });
    if (touristSpotId) and.push({ touristSpots: { some: { touristSpotId } } });
    return and.length ? { AND: and } : {};
};

// ---------------------------------------------------------------
// CREATE  (POST /product/addProduct, multipart/form-data)
// ---------------------------------------------------------------
export const createProduct = async (req: Request, res: Response) => {
    const uploadedPublicIds: string[] = [];
    const files = (req.files ?? {}) as { [fieldname: string]: Express.Multer.File[] };

    try {
        const { title, subtitle, description, durationDays, packagePrice, offerPrice, isQuickGetaway } = req.body;

        // ---------- Parse JSON fields ----------
        let days: DayInput[];
        let departureDates: DepartureInput[];
        let inclusions: InclusionInput[];

        try {
            days = parseJsonField<DayInput[]>(req.body.days, []);
            departureDates = parseJsonField<DepartureInput[]>(req.body.departureDates, []);
            inclusions = parseJsonField<InclusionInput[]>(req.body.inclusions, []);
        } catch {
            return res.status(400).json({ error: 'Invalid JSON in days, departureDates or inclusions.' });
        }

        // ---------- Validate BEFORE uploading anything ----------
        if (!title || !description) {
            return res.status(400).json({ error: 'title and description are required.' });
        }

        const duration = parseInt(durationDays, 10);
        if (Number.isNaN(duration) || duration <= 0) {
            return res.status(400).json({ error: 'durationDays must be a positive integer.' });
        }

        const price = Number(packagePrice);
        if (Number.isNaN(price) || price <= 0) {
            return res.status(400).json({ error: 'packagePrice must be a positive number.' });
        }

        const offer = offerPrice === '' || offerPrice == null ? null : Number(offerPrice);
        if (offer !== null && (Number.isNaN(offer) || offer <= 0 || offer >= price)) {
            return res.status(400).json({
                success: false,
                message: 'Offer price must be greater than 0 and less than the package price.',
            });
        }

        const quickGetaway = isQuickGetaway === true || isQuickGetaway === 'true';

        const heroFile = files.heroImage?.[0];
        if (!heroFile) {
            return res.status(400).json({ error: 'Hero image is required.' });
        }

        // gallery photos (3 or 4) for the auto-sliding product card
        const galleryFiles = files.galleryImages ?? [];
        if (
            galleryFiles.length < MIN_GALLERY_PHOTOS ||
            galleryFiles.length > MAX_GALLERY_PHOTOS
        ) {
            return res.status(400).json({
                error: `Please upload ${MIN_GALLERY_PHOTOS} or ${MAX_GALLERY_PHOTOS} gallery photos (galleryImages).`,
            });
        }

        const dayImageFiles = files.dayImages ?? [];

        for (const d of days) {
            if (d.imageIndex != null && !dayImageFiles[d.imageIndex]) {
                return res.status(400).json({
                    error: `Image missing for day ${d.dayNumber}.`,
                });
            }
        }

        const departureData = [];
        for (const dep of departureDates) {
            const start = new Date(dep.startDate);
            const end = new Date(dep.endDate);
            const total = Number(dep.totalSeats);
            const available = Number(dep.availableSeats);

            if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
                return res.status(400).json({ error: 'Invalid departure date.' });
            }
            if (end <= start) {
                return res.status(400).json({ error: 'Departure endDate must be after startDate.' });
            }
            if (!Number.isInteger(total) || !Number.isInteger(available) || total < 0 || available < 0 || available > total) {
                return res.status(400).json({ error: 'Invalid seat counts (availableSeats must be <= totalSeats).' });
            }

            departureData.push({
                startDate: start,
                endDate: end,
                totalSeats: total,
                availableSeats: available,
            });
        }

        const inclusionData = [];
        for (const inc of inclusions) {
            if (!inc.category || !inc.title) {
                return res.status(400).json({ error: 'Each inclusion needs a category and title.' });
            }
            inclusionData.push({
                category: inc.category,
                title: inc.title,
                description: inc.description ?? '',
            });
        }

        // ---------- Locations ----------
        const locations = parseLocations(req.body);
        if ('error' in locations) {
            return res.status(400).json({ error: locations.error });
        }
        const locationError = await validateLocations(locations, { stateIds: [], cityIds: [], spotIds: [] });
        if (locationError) {
            return res.status(400).json({ error: locationError });
        }

        // ---------- Upload hero + gallery + day images in parallel ----------
        const upload = async (file: Express.Multer.File, folder: string) => {
            const result = await uploadFileToCloudinary(
                file.buffer,
                folder,
                randomId(file.fieldname),
            );
            uploadedPublicIds.push(result.public_id); // track for rollback
            return result;
        };

        const heroPromise = upload(heroFile, 'products/hero');
        const galleryPromises = galleryFiles.map((f) => upload(f, 'products/gallery'));
        const dayPromises = days.map((d) =>
            d.imageIndex != null
                ? upload(dayImageFiles[d.imageIndex]!, 'products/itinerary')
                : Promise.resolve(null),
        );

        // Result order: [hero, ...gallery, ...days]
        const settled = await Promise.allSettled([
            heroPromise,
            ...galleryPromises,
            ...dayPromises,
        ]);
        const failed = settled.find((s) => s.status === 'rejected') as PromiseRejectedResult | undefined;
        if (failed) throw failed.reason;

        const heroResult = (settled[0] as PromiseFulfilledResult<any>).value;

        const galleryUrls: string[] = galleryPromises.map(
            (_, i) => (settled[i + 1] as PromiseFulfilledResult<any>).value.secure_url,
        );

        const dayOffset = 1 + galleryFiles.length;
        const itineraryData = days.map((d, i) => {
            const result = (settled[i + dayOffset] as PromiseFulfilledResult<any>).value;
            return {
                dayNumber: d.dayNumber,
                description: d.description ?? '',
                image: result?.secure_url ?? null,
            };
        });

        // ---------- DB write (single nested create = atomic) ----------
        const newProduct = await prisma.product.create({
            data: {
                title,
                subtitle: subtitle || null,
                description,
                heroImage: heroResult.secure_url,
                durationDays: duration,
                packagePrice: price,
                offerPrice: offer,
                isQuickGetaway: quickGetaway,
                itineraryDays: { create: itineraryData },
                departures: { create: departureData },
                inclusions: { create: inclusionData },
                gallery: {
                    create: {
                        photo1: galleryUrls[0]!,
                        photo2: galleryUrls[1]!,
                        photo3: galleryUrls[2]!,
                        photo4: galleryUrls[3] ?? null, // only when 4 photos sent
                    },
                },
                states: { create: toStateData(locations.states ?? []) },
                cities: { create: toCityData(locations.cities ?? []) },
                touristSpots: { create: toSpotData(locations.touristSpots ?? []) },
            },
            include: {
                itineraryDays: true,
                departures: true,
                inclusions: true,
                gallery: true,
                ...locationInclude,
            },
        });

        return res.status(201).json({ ...newProduct, ...flattenLocations(newProduct) });
    } catch (error) {
        console.error('Product creation failed:', error);

        // Roll back Cloudinary uploads if anything failed
        await Promise.allSettled(
            uploadedPublicIds.map((id) => deleteFromCloudinary(id)),
        );

        return res.status(500).json({ error: 'Internal server error' });
    }
};

const productListSelect = {
    id: true,
    title: true,
    subtitle: true,
    heroImage: true,
    durationDays: true,
    packagePrice: true,
    createdAt: true,
    updatedAt: true,
    offerPrice: true,
    isQuickGetaway: true,
    gallery: {
        select: { photo1: true, photo2: true, photo3: true, photo4: true },
    },
    // light location info for cards / tables (names only)
    states: {
        orderBy: { order: 'asc' },
        select: { isPrimary: true, state: { select: { id: true, name: true, slug: true } } },
    },
    cities: {
        orderBy: { order: 'asc' },
        select: { isPrimary: true, city: { select: { id: true, name: true, slug: true } } },
    },
} satisfies Prisma.ProductSelect;

type ProductListRow = Prisma.ProductGetPayload<{ select: typeof productListSelect }>;

const withListLocations = (p: ProductListRow) => ({
    ...formatProduct(p),
    states: p.states.map((x) => ({ ...x.state, isPrimary: x.isPrimary })),
    cities: p.cities.map((x) => ({ ...x.city, isPrimary: x.isPrimary })),
});

export async function getAllProducts(req: Request, res: Response) {
    try {
        const products = await prisma.product.findMany({
            where: buildLocationFilter(req.query),
            select: productListSelect,
            orderBy: { createdAt: 'desc' },
        });
        const data = products.map(withListLocations);
        return res.status(200).json({ success: true, count: data.length, data });
    } catch (error) {
        console.error('Error fetching all products:', error);
        return res.status(500).json({ success: false, message: 'Failed to fetch products.' });
    }
}

export async function getQuickGetaways(req: Request, res: Response) {
    try {
        const products = await prisma.product.findMany({
            where: { isQuickGetaway: true, ...buildLocationFilter(req.query) },
            select: productListSelect,
            orderBy: { createdAt: 'desc' },
        });
        const data = products.map(withListLocations);
        return res.status(200).json({ success: true, count: data.length, data });
    } catch (error) {
        console.error('Error fetching quick getaways:', error);
        return res.status(500).json({ success: false, message: 'Failed to fetch quick getaways.' });
    }
}

export async function getProductById(req: Request, res: Response) {
    try {
        const id = req.params.id;

        if (typeof id !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Invalid product id.',
            });
        }

        const product = await prisma.product.findUnique({
            where: { id },
            include: {
                gallery: true,
                itineraryDays: { orderBy: { dayNumber: 'asc' } },
                departures: { orderBy: { startDate: 'asc' } },
                inclusions: true,
                ...locationInclude,
            },
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found.',
            });
        }

        return res.status(200).json({
            success: true,
            data: { ...formatProduct(product), ...flattenLocations(product) },
        });
    } catch (error) {
        console.error('Error fetching product by id:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch the product from the database.',
        });
    }
}

export async function setQuickGetaway(req: Request, res: Response) {
    try {
        const id  = req.params.id;
        const isQuickGetaway  = req.body.isQuickGetaway;

        if (typeof id !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Invalid product id.',
            });
        }

        if (typeof isQuickGetaway !== 'boolean') {
            return res.status(400).json({ success: false, message: 'isQuickGetaway must be a boolean.' });
        }

        const product = await prisma.product.update({
            where: { id },
            data: { isQuickGetaway },
            select: { id: true, isQuickGetaway: true },
        });

        return res.status(200).json({ success: true, data: product });
    } catch (error: any) {
        if (error?.code === 'P2025') {
            return res.status(404).json({ success: false, message: 'Product not found.' });
        }
        console.error('Error updating quick getaway:', error);
        return res.status(500).json({ success: false, message: 'Failed to update product.' });
    }
}

// Extra field on DayInput for updates:
//   existingImage?: string | null  -> keep this already-uploaded image
// (imageIndex still means "use a NEW file from files.dayImages")
interface UpdateDayInput extends DayInput {
    existingImage?: string | null;
}

// Cloudinary URL -> public_id, e.g.
// https://res.cloudinary.com/x/image/upload/v123/products/hero/hero-abc.jpg
//   -> products/hero/hero-abc
const publicIdFromUrl = (url?: string | null): string | null => {
    if (!url) return null;
    const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[^./]+$/);
    return match?.[1] ?? null;
};

const deleteUrlsFromCloudinary = async (urls: Array<string | null | undefined>) => {
    const ids = urls
        .map(publicIdFromUrl)
        .filter((id): id is string => id !== null);
    await Promise.allSettled(ids.map((id) => deleteFromCloudinary(id)));
};

// ---------------------------------------------------------------
// UPDATE  (PATCH/PUT /products/:id, multipart/form-data)
// Every field is optional; only what you send is changed.
//  - heroImage (file)        -> replaces hero
//  - galleryImages (3-4)     -> replaces the whole gallery
//  - days / departureDates / inclusions (JSON string) -> replace the whole set
//  - states / cities / touristSpots (JSON string)     -> replace that whole set
// ---------------------------------------------------------------
export const updateProduct = async (req: Request, res: Response) => {
    const newPublicIds: string[] = [];
    const files = (req.files ?? {}) as { [fieldname: string]: Express.Multer.File[] };

    try {
        const id = req.params.id;
        if (typeof id !== 'string') {
            return res.status(400).json({ success: false, message: 'Invalid product id.' });
        }

        const existing = await prisma.product.findUnique({
            where: { id },
            include: {
                gallery: true,
                itineraryDays: true,
                states: { select: { stateId: true } },
                cities: { select: { cityId: true } },
                touristSpots: { select: { touristSpotId: true } },
            },
        });
        if (!existing) {
            return res.status(404).json({ success: false, message: 'Product not found.' });
        }

        const body = req.body ?? {};
        const data: Prisma.ProductUpdateInput = {};

        // ---------- Scalars ----------
        if (body.title !== undefined) {
            if (!String(body.title).trim()) {
                return res.status(400).json({ error: 'title cannot be empty.' });
            }
            data.title = String(body.title).trim();
        }
        if (body.subtitle !== undefined) {
            data.subtitle = String(body.subtitle).trim() || null;
        }
        if (body.description !== undefined) {
            if (!String(body.description).trim()) {
                return res.status(400).json({ error: 'description cannot be empty.' });
            }
            data.description = body.description;
        }
        if (body.durationDays !== undefined) {
            const duration = parseInt(body.durationDays, 10);
            if (Number.isNaN(duration) || duration <= 0) {
                return res.status(400).json({ error: 'durationDays must be a positive integer.' });
            }
            data.durationDays = duration;
        }
        if (body.isQuickGetaway !== undefined) {
            data.isQuickGetaway = body.isQuickGetaway === true || body.isQuickGetaway === 'true';
        }

        // ---------- Price / offer (validated against the effective values) ----------
        const price =
            body.packagePrice !== undefined ? Number(body.packagePrice) : Number(existing.packagePrice);
        if (Number.isNaN(price) || price <= 0) {
            return res.status(400).json({ error: 'packagePrice must be a positive number.' });
        }

        let offer: number | null =
            existing.offerPrice != null ? Number(existing.offerPrice) : null;
        if (body.offerPrice !== undefined) {
            offer =
                body.offerPrice === '' || body.offerPrice === null || body.offerPrice === 'null'
                    ? null
                    : Number(body.offerPrice);
        }
        if (offer !== null && (Number.isNaN(offer) || offer <= 0 || offer >= price)) {
            return res.status(400).json({
                success: false,
                message: 'Offer price must be greater than 0 and less than the package price.',
            });
        }
        if (body.packagePrice !== undefined) data.packagePrice = price;
        if (body.offerPrice !== undefined || body.packagePrice !== undefined) data.offerPrice = offer;

        // ---------- JSON collections ----------
        let days: UpdateDayInput[] | undefined;
        let departureDates: DepartureInput[] | undefined;
        let inclusions: InclusionInput[] | undefined;
        try {
            if (body.days !== undefined) days = parseJsonField<UpdateDayInput[]>(body.days, []);
            if (body.departureDates !== undefined)
                departureDates = parseJsonField<DepartureInput[]>(body.departureDates, []);
            if (body.inclusions !== undefined)
                inclusions = parseJsonField<InclusionInput[]>(body.inclusions, []);
        } catch {
            return res.status(400).json({ error: 'Invalid JSON in days, departureDates or inclusions.' });
        }

        if (departureDates) {
            const departureData = [];
            for (const dep of departureDates) {
                const start = new Date(dep.startDate);
                const end = new Date(dep.endDate);
                const total = Number(dep.totalSeats);
                const available = Number(dep.availableSeats);

                if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
                    return res.status(400).json({ error: 'Invalid departure date.' });
                }
                if (end <= start) {
                    return res.status(400).json({ error: 'Departure endDate must be after startDate.' });
                }
                if (
                    !Number.isInteger(total) || !Number.isInteger(available) ||
                    total < 0 || available < 0 || available > total
                ) {
                    return res.status(400).json({ error: 'Invalid seat counts (availableSeats must be <= totalSeats).' });
                }
                departureData.push({ startDate: start, endDate: end, totalSeats: total, availableSeats: available });
            }
            data.departures = { deleteMany: {}, create: departureData };
        }

        if (inclusions) {
            const inclusionData = [];
            for (const inc of inclusions) {
                if (!inc.category || !inc.title) {
                    return res.status(400).json({ error: 'Each inclusion needs a category and title.' });
                }
                inclusionData.push({
                    category: inc.category,
                    title: inc.title,
                    description: inc.description ?? '',
                });
            }
            data.inclusions = { deleteMany: {}, create: inclusionData };
        }

        // ---------- Locations (only the lists that were sent are replaced) ----------
        const locations = parseLocations(body);
        if ('error' in locations) {
            return res.status(400).json({ error: locations.error });
        }
        if (Object.keys(locations).length > 0) {
            const locationError = await validateLocations(locations, {
                stateIds: existing.states.map((s) => s.stateId),
                cityIds: existing.cities.map((c) => c.cityId),
                spotIds: existing.touristSpots.map((t) => t.touristSpotId),
            });
            if (locationError) {
                return res.status(400).json({ error: locationError });
            }
            if (locations.states) data.states = { deleteMany: {}, create: toStateData(locations.states) };
            if (locations.cities) data.cities = { deleteMany: {}, create: toCityData(locations.cities) };
            if (locations.touristSpots) {
                data.touristSpots = { deleteMany: {}, create: toSpotData(locations.touristSpots) };
            }
        }

        // ---------- Image validation (BEFORE uploading anything) ----------
        const heroFile = files.heroImage?.[0];

        const galleryFiles = files.galleryImages ?? [];
        const replaceGallery = galleryFiles.length > 0;
        if (
            replaceGallery &&
            (galleryFiles.length < MIN_GALLERY_PHOTOS || galleryFiles.length > MAX_GALLERY_PHOTOS)
        ) {
            return res.status(400).json({
                error: `Please upload ${MIN_GALLERY_PHOTOS} or ${MAX_GALLERY_PHOTOS} gallery photos (galleryImages).`,
            });
        }

        const dayImageFiles = files.dayImages ?? [];
        const existingDayImages = new Set(
            existing.itineraryDays.map((d) => d.image).filter((u): u is string => !!u),
        );
        if (days) {
            for (const d of days) {
                if (d.imageIndex != null && !dayImageFiles[d.imageIndex]) {
                    return res.status(400).json({ error: `Image missing for day ${d.dayNumber}.` });
                }
                if (d.imageIndex == null && d.existingImage && !existingDayImages.has(d.existingImage)) {
                    return res.status(400).json({ error: `Unknown existing image for day ${d.dayNumber}.` });
                }
            }
        }

        // ---------- Uploads ----------
        const upload = async (file: Express.Multer.File, folder: string) => {
            const result = await uploadFileToCloudinary(file.buffer, folder, randomId(file.fieldname));
            newPublicIds.push(result.public_id); // tracked for rollback
            return result;
        };

        const heroPromise = heroFile ? upload(heroFile, 'products/hero') : Promise.resolve(null);
        const galleryPromises = galleryFiles.map((f) => upload(f, 'products/gallery'));
        const dayPromises = (days ?? []).map((d) =>
            d.imageIndex != null
                ? upload(dayImageFiles[d.imageIndex]!, 'products/itinerary')
                : Promise.resolve(null),
        );

        // Order: [hero, ...gallery, ...days]
        const settled = await Promise.allSettled([heroPromise, ...galleryPromises, ...dayPromises]);
        const failed = settled.find((s) => s.status === 'rejected') as PromiseRejectedResult | undefined;
        if (failed) throw failed.reason;

        const valueAt = (i: number) => (settled[i] as PromiseFulfilledResult<any>).value;

        // URLs that stop being referenced -> deleted from Cloudinary after DB success
        const urlsToDelete: Array<string | null | undefined> = [];

        const heroResult = valueAt(0);
        if (heroResult) {
            data.heroImage = heroResult.secure_url;
            urlsToDelete.push(existing.heroImage);
        }

        if (replaceGallery) {
            const urls: string[] = galleryFiles.map((_, i) => valueAt(i + 1).secure_url);
            const galleryData = {
                photo1: urls[0]!,
                photo2: urls[1]!,
                photo3: urls[2]!,
                photo4: urls[3] ?? null,
            };
            data.gallery = { upsert: { create: galleryData, update: galleryData } };
            if (existing.gallery) {
                urlsToDelete.push(
                    existing.gallery.photo1,
                    existing.gallery.photo2,
                    existing.gallery.photo3,
                    existing.gallery.photo4,
                );
            }
        }

        if (days) {
            const dayOffset = 1 + galleryFiles.length;
            const keptUrls = new Set<string>();
            const itineraryData = days.map((d, i) => {
                const uploaded = valueAt(i + dayOffset);
                const image: string | null =
                    uploaded?.secure_url ?? (d.imageIndex == null ? d.existingImage ?? null : null);
                if (image && !uploaded) keptUrls.add(image);
                return { dayNumber: d.dayNumber, description: d.description ?? '', image };
            });
            data.itineraryDays = { deleteMany: {}, create: itineraryData };
            for (const url of existingDayImages) {
                if (!keptUrls.has(url)) urlsToDelete.push(url);
            }
        }

        if (Object.keys(data).length === 0) {
            return res.status(400).json({ error: 'Nothing to update.' });
        }

        // ---------- DB write (nested update = atomic) ----------
        const updated = await prisma.product.update({
            where: { id },
            data,
            include: {
                itineraryDays: { orderBy: { dayNumber: 'asc' } },
                departures: { orderBy: { startDate: 'asc' } },
                inclusions: true,
                gallery: true,
                ...locationInclude,
            },
        });

        // Old images are only removed once the DB write has succeeded
        await deleteUrlsFromCloudinary(urlsToDelete);

        return res.status(200).json({
            success: true,
            data: { ...formatProduct(updated), ...flattenLocations(updated) },
        });
    } catch (error: any) {
        console.error('Product update failed:', error);

        // Roll back anything uploaded during this request
        await Promise.allSettled(newPublicIds.map((pid) => deleteFromCloudinary(pid)));

        if (error?.code === 'P2025') {
            return res.status(404).json({ success: false, message: 'Product not found.' });
        }
        return res.status(500).json({ success: false, message: 'Failed to update product.' });
    }
};

// ---------------------------------------------------------------
// DELETE  (DELETE /products/:id)
// ---------------------------------------------------------------
export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        if (typeof id !== 'string') {
            return res.status(400).json({ success: false, message: 'Invalid product id.' });
        }

        const product = await prisma.product.findUnique({
            where: { id },
            include: { gallery: true, itineraryDays: true },
        });
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found.' });
        }

        // Child rows (itinerary, departures, inclusions, gallery and the
        // product_states / product_cities / product_tourist_spots links) are all
        // onDelete: Cascade in schema.prisma, so one delete removes them too.
        await prisma.product.delete({ where: { id } });

        // DB row is gone; clean up images (best-effort, never fails the request)
        await deleteUrlsFromCloudinary([
            product.heroImage,
            product.gallery?.photo1,
            product.gallery?.photo2,
            product.gallery?.photo3,
            product.gallery?.photo4,
            ...product.itineraryDays.map((d) => d.image),
        ]);

        return res.status(200).json({ success: true, message: 'Product deleted.' });
    } catch (error: any) {
        if (error?.code === 'P2025') {
            return res.status(404).json({ success: false, message: 'Product not found.' });
        }
        if (error?.code === 'P2003') {
            return res.status(409).json({
                success: false,
                message: 'Product is still referenced by other records (e.g. bookings) and cannot be deleted.',
            });
        }
        console.error('Error deleting product:', error);
        return res.status(500).json({ success: false, message: 'Failed to delete product.' });
    }
};

