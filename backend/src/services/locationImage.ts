import { uploadFileToCloudinary, deleteFromCloudinary } from "./cloudinary.js";

/** Uploads the in-memory file to Cloudinary and returns its secure URL. */
export const uploadLocationImage = async (
    file: Express.Multer.File,
    folder: "states" | "cities" | "tourist-spots",
): Promise<string> => {
    const result = await uploadFileToCloudinary(file.buffer, `locations/${folder}`);
    return result.secure_url;
};

// https://res.cloudinary.com/<cloud>/image/upload/v123/locations/states/abc.jpg -> locations/states/abc
const getPublicId = (url: string): string | null => {
    const match = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[a-zA-Z0-9]+)?$/);
    return match ? decodeURIComponent(match[1]!) : null;
};

/** Best-effort delete of an old / orphaned image. Never throws. */
export const removeCloudinaryImage = async (url?: string | null): Promise<void> => {
    if (!url || !url.includes("res.cloudinary.com")) return;
    const publicId = getPublicId(url);
    if (!publicId) return;
    await deleteFromCloudinary(publicId).catch((e) =>
        console.error("[cloudinary] failed to delete", publicId, e),
    );
};