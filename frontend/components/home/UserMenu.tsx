"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HeartIcon, LayoutDashboardIcon, LogOutIcon, MailIcon } from "lucide-react";
// import { useAppDispatch, useAppSelector } from "@/app/lib/redux/hooks";
import { useAppDispatch, useAppSelector } from "@/app/lib/redux/hooks";
import { logoutUser } from "@/app/lib/redux/features/auth/authSlice";
import UserAvatar from "./UserAvatar";
// TODO: point at the reducer that resets auth state (see the snippet in authSlice-logout.md)

// 1. Add the name fields to your interface based on what your API returns
interface User {
    name?: string;
    fullName?: string;
    firstName?: string;
    lastName?: string;
    surname?: string; // Sometimes backends use "surname" instead of "lastName"
    email?: string;
    role?: string; // "ADMIN" | "USER" ...
    avatar?: string | null; // Google profile photo URL
}



export default function UserMenu() {
    const user = useAppSelector((s) => s.auth.user) as User | null;

    console.log(user?.name);
    console.log(user?.email);

    const dispatch = useAppDispatch();
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState<string | null>(null);
    const ref = useRef<HTMLDivElement>(null);
    // const user = useAppSelector((state) => state.auth.user);

    useEffect(() => {
        if (!open) return;
        const onClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    if (!user) return null;

    const handleLogout = async () => {
        setLoggingOut(true);
        setLogoutError(null);

        try {
            // unwrap() throws if the thunk is rejected
            await dispatch(logoutUser()).unwrap();
            setOpen(false);
            router.push("/");
            router.refresh();
        } catch (error) {
            setLogoutError(typeof error === "string" ? error : "Logout failed");
        } finally {
            setLoggingOut(false);
        }
    };

    // 2. Extract first and last name
    const firstName = user.firstName || "";
    // Check for lastName or surname, whichever your backend uses
    const lastName = user.lastName || user.surname || "";

    // Fallback to fullName or name if firstName is empty
    const displayName = user.name || user.fullName || `${firstName} ${lastName}`.trim() || "User";

    // Photo if there is one (Google), otherwise the first letter of the name
    const avatarUser = { firstName: firstName || displayName, lastName, email: user.email, avatar: user.avatar };
    const email = user.email;
    const isAdmin = user.role?.toUpperCase() === "ADMIN";



    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label="Account menu"
                aria-haspopup="menu"
                aria-expanded={open}
                className="flex size-9 items-center justify-center overflow-hidden rounded-full border-2 border-[#f5b82e] bg-[#10302a] transition-opacity hover:opacity-90"
            >
                <UserAvatar user={avatarUser} className="size-full" />
            </button>

            {open && (
                <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border bg-white text-neutral-900 shadow-2xl"
                >
                    <div className="flex items-center gap-3 border-b px-4 py-3">
                        {/* Avatar Circle */}
                        <UserAvatar user={avatarUser} className="size-10" />

                        {/* Name and Email Area */}
                        <div className="min-w-0">
                            {/* 3. Render Name and Surname here */}
                            <p className="truncate text-sm font-semibold">
                                {firstName} {lastName}
                                {/* If they don't have firstName/lastName but have 'name', show that instead */}
                                {!firstName && !lastName && displayName}
                            </p>

                            {email && (
                                <p className="flex items-center gap-1 truncate text-xs text-neutral-500">
                                    <MailIcon className="size-3 shrink-0" />
                                    <span className="truncate">{email}</span>
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="p-1.5">
                        {isAdmin && (
                            <Link
                                href="/admin"
                                role="menuitem"
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#10302a] transition-colors hover:bg-[#10302a]/5"
                            >
                                <LayoutDashboardIcon className="size-4 text-[#1f5a4a]" aria-hidden="true" />
                                Admin panel
                            </Link>
                        )}

                        <Link
                            href="/wishlist"
                            role="menuitem"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#10302a] transition-colors hover:bg-[#10302a]/5"
                        >
                            <HeartIcon className="size-4 text-rose-500" aria-hidden="true" />
                            Wishlist
                        </Link>

                        <button
                            type="button"
                            role="menuitem"
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
                        >
                            <LogOutIcon className="size-4" aria-hidden="true" />
                            {loggingOut ? "Logging out..." : "Log out"}
                        </button>
                        {logoutError && (
                            <p role="alert" className="px-3 py-2 text-xs text-red-600">
                                {logoutError}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}