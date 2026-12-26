import type{ Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { redisClient } from "../config/redis.js";

export interface AuthPayload extends jwt.JwtPayload {
    id: string; // match whatever you pass to jwt.sign at login
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthPayload;
        }
    }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const token: string | undefined = req.cookies?.token;

        if (!token) {
            return res.status(401).json({ success: false, message: "Please log in to continue" });
        }

        // Throws if the signature is wrong or the token has expired
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as AuthPayload;

        if (!payload.userId) {
            return res.status(401).json({ success: false, message: "Invalid session, please log in again" });
        }

        // Same key format as logout
        const isBlocked = await redisClient.exists(`token:${token}`);

        if (isBlocked) {
            return res.status(401).json({ success: false, message: "Session ended, please log in again" });
        }

        req.user = payload;
        return next();
    } catch (err) {
        if (err instanceof jwt.JsonWebTokenError) {
            // Also covers TokenExpiredError and NotBeforeError
            return res.status(401).json({ success: false, message: "Invalid or expired session, please log in again" });
        }

        // Redis or unexpected failure: deny access rather than skip the blocklist check
        console.error("Auth middleware error:", err);
        return res.status(503).json({ success: false, message: "Authentication unavailable, please try again" });
    }
};