import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// import {prisma} from "../config/sqlConnect.js"
import prisma from "../config/sqlConnect.js";
import { randomUUID } from "crypto";
import { requestEmailOtp, verifyEmailOtp } from "../services/otpService.js";
import { sendOtpEmail } from "../lib/mail.js";
import { redisClient } from "../config/redis.js";
import { OAuth2Client } from 'google-auth-library';
const googleClient = new OAuth2Client();


// POST /auth/google   body: { credential }
export const googleLogin = async (req: Request, res: Response) => {
    const credential = req.body?.credential;
    if (typeof credential !== 'string' || !credential) {
        return res.status(400).json({ message: 'Google credential is required.' });
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;
    const jwtSecret = process.env.JWT_SECRET;
    if (!clientId || !jwtSecret) {
        console.error('GOOGLE_CLIENT_ID or JWT_SECRET is not set.');
        return res.status(500).json({ message: 'Internal server error.' });
    }

    // 1. Verify the ID token with Google (checks signature, expiry and audience)
    let payload;
    try {
        const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: clientId });
        payload = ticket.getPayload();
    } catch (err) {
        console.error('Google token verification failed:', err);
        return res.status(401).json({ message: 'Invalid Google token.' });
    }

    if (!payload?.email || !payload.email_verified) {
        return res.status(401).json({ message: 'Google account email is not verified.' });
    }

    try {
        const { sub: googleId, name, picture, given_name, family_name } = payload;
        const email = payload.email.toLowerCase();
        const firstName = given_name || name?.split(' ')[0] || 'User';
        const lastName = family_name || name?.split(' ').slice(1).join(' ') || '';

        // 2. Find the user: by googleId first, then by email (links older email/password accounts)
        let user = await prisma.user.findUnique({ where: { googleId } });

        if (!user) {
            const byEmail = await prisma.user.findUnique({ where: { email } });

            if (byEmail) {
                user = await prisma.user.update({
                    where: { id: byEmail.id },
                    data: {
                        googleId,
                        is_verified: true, // Google already verified this email
                        avatar: byEmail.avatar ?? picture ?? null,
                        // An unverified password may have been set by someone else
                        ...(!byEmail.is_verified && { password: null }),
                    },
                });
            } else {
                user = await prisma.user.create({
                    data: {
                        email,
                        firstName,
                        lastName,
                        googleId,
                        avatar: picture ?? null,
                        is_verified: true,
                        // password stays null
                    },
                });
            }
        }

        // 3. Issue the session token (same shape as email/password login)
        const maxAgeMs = 7 * 24 * 60 * 60 * 1000;
        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            jwtSecret,
            { expiresIn: Math.floor(maxAgeMs / 1000) },
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            // sameSite: "none",
            path: "/",
            maxAge: maxAgeMs,
        });

        return res.status(200).json({
            message: 'Logged in successfully',
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                avatar: user.avatar,
                role: user.role,
            },
        });
    } catch (err) {
        console.error('Google login failed:', err);
        return res.status(500).json({ message: 'Google login failed. Please try again.' });
    }
};

// ---------------------------------------------------------
// 1. REGISTER: Create account & trigger 6-digit OTP
// ---------------------------------------------------------
export async function register(req: Request, resp: Response): Promise<void> {
    try {
        const { email, password, firstName, lastName, role } = req.body;

        if (!email || !password) {
            resp.status(400).json({ error: "Email and password are required." });
            return;
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await prisma.user.findUnique({
            where: { email: normalizedEmail },
        });

        if (existingUser) {
            resp.status(409).json({ error: "User with this email already exists." });
            return;
        }

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Save user with is_verified = false
        const newUser = await prisma.user.create({
            data: {
                id: randomUUID(),
                email: normalizedEmail,
                password: hashedPassword,
                firstName: firstName || null,
                lastName: lastName || null,
                role: role || "USER",
                is_verified: false,
            },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                is_verified: true,
                createdAt: true,
            },
        });

        // Send 6-digit OTP
        const status = await requestEmailOtp(normalizedEmail, sendOtpEmail);
        console.log(status);

        resp.status(201).json({
            message: "Registration successful. Please verify the 6-digit code sent to your email.",
            requiresVerification: true,
            user: newUser,
        });
    } catch (error) {
        console.error("Register Error:", error);
        resp.status(500).json({ error: "Internal server error during registration." });
    }
}

// ---------------------------------------------------------
// 2. VERIFY EMAIL: Validate OTP & Auto-login
// ---------------------------------------------------------
export async function verifyEmail(req: Request, resp: Response): Promise<void> {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            resp.status(400).json({ error: "Email and 6-digit OTP are required." });
            return;
        }

        const normalizedEmail = email.toLowerCase().trim();
        const result = await verifyEmailOtp(normalizedEmail, otp);

        if (!result.success) {
            resp.status(400).json({
                error: result.error,
                remainingAttempts: result.remainingAttempts,
            });
            return;
        }

        // Fetch user to issue session token
        const user = await prisma.user.findUnique({
            where: { email: normalizedEmail },
        });

        if (!user) {
            resp.status(404).json({ error: "User account not found." });
            return;
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            console.error("JWT_SECRET is not defined in environment variables.");
            resp.status(500).json({ error: "Internal server error." });
            return;
        }

        const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, jwtSecret, { expiresIn: 60 * 60 });
        resp.cookie("token", token, { httpOnly: true, sameSite: "none", path: "/", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 1000, });

        resp.status(200).json({
            message: "Email verified successfully.",
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("Verify Email Error:", error);
        resp.status(500).json({ error: "Internal server error during verification." });
    }
}

// ---------------------------------------------------------
// 3. RESEND OTP: Allow user to request a fresh code
// ---------------------------------------------------------
export async function resendVerificationOtp(req: Request, resp: Response): Promise<void> {
    try {
        const { email } = req.body;

        if (!email) {
            resp.status(400).json({ error: "Email is required." });
            return;
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await prisma.user.findUnique({
            where: { email: normalizedEmail },
        });

        if (!user) {
            resp.status(404).json({ error: "User not found." });
            return;
        }

        if (user.is_verified) {
            resp.status(400).json({ error: "Email is already verified." });
            return;
        }

        await requestEmailOtp(normalizedEmail, sendOtpEmail);

        resp.status(200).json({ message: "A new 6-digit code has been sent to your email." });
    } catch (error) {
        console.error("Resend OTP Error:", error);
        resp.status(500).json({ error: "Internal server error while resending code." });
    }
}

// ---------------------------------------------------------
// 4. LOGIN: Guard unverified accounts
// ---------------------------------------------------------
export async function login(req: Request, resp: Response): Promise<void> {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            resp.status(400).json({ error: "Email and password are required." });
            return;
        }

        const normalizedEmail = email.toLowerCase().trim();

        const user = await prisma.user.findUnique({
            where: { email: normalizedEmail },
        });

        if (!user) {
            resp.status(401).json({ error: "Invalid email or password." });
            return;
        }
        if (!user.password) {
            resp.status(400).json({ message: 'This account uses Google sign-in.' });
            return;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            resp.status(401).json({ error: "Invalid email or password." });
            return;
        }

        // Guard: Prevent unverified users from logging in
        if (!user.is_verified) {
            resp.status(403).json({
                error: "Your email is not verified. Please verify your email before logging in.",
                requiresVerification: true,
            });
            return;
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            console.error("JWT_SECRET is not defined in environment variables.");
            resp.status(500).json({ error: "Internal server error." });
            return;
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            jwtSecret,
            { expiresIn: 60 * 60 }
        );

        resp.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            // sameSite: "lax",
            sameSite: "none",
            path: "/",
            maxAge: 60 * 60 * 1000,
        });

        resp.status(200).json({
            message: "Login successful",
            user: {
                // id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("Login Error:", error);
        resp.status(500).json({ error: "Internal server error during login." });
    }
}


// export async function checkAuth(req: Request, resp: Response): Promise<void> {
//     try {
//         const token = req.cookies?.token;
//         if (!token) {
//             resp.status(401).json({ error: "Not authenticated" });
//             return;
//         }

//         const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
//         const user = await prisma.user.findUnique({
//             where: { id: decoded.userId },
//             select: { id: true, email: true, firstName: true, lastName: true, role: true, avatar: true },
//         });
//         if (!user) {
//             resp.status(401).json({ error: "User not found" });
//             return;
//         }
//         console.log("check auth execution success");
//         resp.status(200).json({ user });
//     } catch {
//         resp.status(401).json({ error: "Invalid or expired token" });
//     }
// }


export async function checkAuth(req: Request, resp: Response): Promise<void> {
    try {
        // console.logreq);
        const token = req.cookies?.token;
        console.log(token);
        if (!token) {
            resp.status(401).json({ error: "Not authenticated" });
            return;
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
        console.log(decoded);

        // Reject tokens that were blocklisted (e.g. on logout)
        const isBlocked = await redisClient.exists(`token:${token}`);
        if (isBlocked) {
            resp.status(401).json({ error: "Token has been revoked" });
            return;
        }

        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            select: { id: true, email: true, firstName: true, lastName: true, role: true, avatar: true },
        });
        if (!user) {
            resp.status(401).json({ error: "User not found" });
            return;
        }
        console.log("check auth execution success");
        resp.status(200).json({ user });
    } catch {
        resp.status(401).json({ error: "Invalid or expired token" });
    }
}


// Must match the options used when the cookie was set at login
const cookieOptions = {
    httpOnly: true,
    sameSite: "lax" as const, // "none" + secure: true if frontend and API are on different domains
    secure: process.env.NODE_ENV === "production",
};

export const logout = async (req: Request, res: Response) => {
    try {
        const token: string | undefined = req.cookies?.token;

        if (token) {
            try {
                const payload = jwt.verify(token, process.env.JWT_SECRET as string) as jwt.JwtPayload;
                if (payload.exp) {
                    await redisClient.set(`token:${token}`, "blocked", { EXAT: payload.exp });
                }
            } catch (err) {
                // Invalid or expired token: nothing to block. A Redis failure still lands in the outer catch.
                if (!(err instanceof jwt.JsonWebTokenError)) throw err;
            }
        }

        res.clearCookie("token", cookieOptions);
        return res.status(200).json({ success: true, message: "Logged out successfully" });
    } catch (err) {
        console.error("Logout error:", err);
        return res.status(503).json({ success: false, message: "Logout failed, please try again" });
    }
};