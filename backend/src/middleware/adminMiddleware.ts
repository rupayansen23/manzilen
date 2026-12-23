import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { redisClient } from "../config/redis.js";
import type { AuthPayload } from "./userMiddleware.js";

// type AuthPayload = { id: string; role: string };

declare global {
    namespace Express {
        interface Request {
            user?: AuthPayload;
        }
    }
}

// 1) Who is calling? Reads the JWT from the cookie or the Authorization header.
export const adminMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    const token =
        req.cookies?.token ?? (header?.startsWith("Bearer ") ? header.slice(7) : undefined);

    if (!token) {
        return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET as string) as AuthPayload;
        const isBlocked = await redisClient.exists(`token:${token}`);
        if (isBlocked) {
            return res.status(401).json({ success: false, message: "Session ended, please log in again" });
        }

        if (req.user?.role?.toLowerCase() !== "admin") {
            return res.status(403).json({ success: false, message: "Admin access only" });
        }
        next();
    } catch {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};
