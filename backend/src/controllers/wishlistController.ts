import type { Request, Response } from "express";
import prisma from "../config/sqlConnect.js";
import { formatProduct } from "../services/formatProduct.js";

function getUserId(req: Request, res: Response): string | null {
    const userId = req.user?.userId;
    if (!userId) {
        res.status(401).json({ success: false, message: "Please log in to continue" });
        return null;
    }
    return userId;
}

export async function getWishlist(req: Request, res: Response) {
    const userId = getUserId(req, res);
    if (!userId) return;

    try {
        const wishlist = await prisma.wishlistItem.findMany({
            where: { userId },
            include: { product: { include: { gallery: true } } },
            orderBy: { createdAt: "desc" },
        });

        return res.status(200).json({
            success: true,
            count: wishlist.length,
            data: wishlist.map(({ product }) => formatProduct(product)),
        });
    } catch (error) {
        console.error("Error fetching wishlist:", error);
        return res.status(500).json({ success: false, message: "Failed to fetch wishlist." });
    }
}

export async function addWishlistItem(req: Request, res: Response) {
    const userId = getUserId(req, res);
    if (!userId) return;

    const { productId } = req.params;
    if (typeof productId !== "string" || productId.length === 0) {
        return res.status(400).json({ success: false, message: "Invalid product id." });
    }

    try {
        const product = await prisma.product.findUnique({ where: { id: productId }, select: { id: true } });
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }

        await prisma.wishlistItem.upsert({
            where: { userId_productId: { userId, productId } },
            create: { userId, productId },
            update: {},
        });

        return res.status(200).json({ success: true, message: "Product added to wishlist." });
    } catch (error) {
        console.error("Error adding wishlist item:", error);
        return res.status(500).json({ success: false, message: "Failed to add product to wishlist." });
    }
}

export async function removeWishlistItem(req: Request, res: Response) {
    const userId = getUserId(req, res);
    if (!userId) return;

    const { productId } = req.params;
    if (typeof productId !== "string" || productId.length === 0) {
        return res.status(400).json({ success: false, message: "Invalid product id." });
    }

    try {
        await prisma.wishlistItem.deleteMany({ where: { userId, productId } });
        return res.status(200).json({ success: true, message: "Product removed from wishlist." });
    } catch (error) {
        console.error("Error removing wishlist item:", error);
        return res.status(500).json({ success: false, message: "Failed to remove product from wishlist." });
    }
}
