
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/app/lib/redux/hooks";
import { checkAuth } from "@/app/lib/redux/features/auth/authSlice";

export function AdminGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const [status, setStatus] = useState<
        "checking" | "allowed"
    >("checking");

    useEffect(() => {
        let active = true;

        const verifyAdmin = async () => {
            try {
                const result = await dispatch(checkAuth());

                if (!active) return;

                if (checkAuth.fulfilled.match(result)) {
                    const role = String(
                        result.payload?.role ?? ""
                    ).toUpperCase();

                    if (role === "ADMIN") {
                        setStatus("allowed");
                    } else {
                        router.replace("/");
                    }
                } else {
                    router.replace("/sign-in?next=%2Fadmin");
                }
            } catch (error) {
                console.error("Admin verification failed:", error);

                if (active) {
                    router.replace("/sign-in?next=%2Fadmin");
                }
            }
        };

        verifyAdmin();

        return () => {
            active = false;
        };
    }, [dispatch, router]);

    if (status !== "allowed") {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p>Verifying admin access...</p>
            </div>
        );
    }

    return <>{children}</>;
}

