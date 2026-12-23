// components/admin/AdminGuard.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/app/lib/redux/hooks";
import { checkAuth } from "@/app/lib/redux/features/auth/authSlice";

export function AdminGuard({ children }: { children: React.ReactNode }) {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const [status, setStatus] = useState<"checking" | "allowed">("checking");

    // useEffect(() => {
    //     let active = true;

    //     dispatch(checkAuth()).then((res) => {
    //         if (!active) return;

    //         if (checkAuth.fulfilled.match(res)) {
    //             const role = String(res.payload.role ?? "").toUpperCase();
    //             console.log("check-auth user:", res.payload); // remove after debugging

    //             if (role === "ADMIN") {
    //                 setStatus("allowed");
    //             } else {
    //                 router.replace("/"); // logged in but not an admin
    //             }
    //         } else {
    //             router.replace("/sign-in"); // not logged in
    //         }
    //     });

    //     return () => {
    //         active = false;
    //     };
    // }, [dispatch, router]);
    useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
        const res = await dispatch(checkAuth());

        console.log("ACTION TYPE:", res.type);
        console.log("FULFILLED:", checkAuth.fulfilled.match(res));
        console.log("PAYLOAD:", "payload" in res ? res.payload : null);
        console.log("ERROR:", "error" in res ? res.error : null);

        if (!active) return;

        if (checkAuth.fulfilled.match(res)) {
            const role = String(res.payload.role ?? "").toUpperCase();

            console.log("ADMIN ROLE:", role);

            if (role === "ADMIN") {
                setStatus("allowed");
            } else {
                router.replace("/");
            }
        } else {
            router.replace("/sign-in");
        }
    };

    verifyAdmin();

    return () => {
        active = false;
    };
}, [dispatch, router]);

    if (status !== "allowed") return null; // or a spinner

    return <>{children}</>;
}