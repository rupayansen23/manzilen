"use client";
import React, { Suspense, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { useAppDispatch } from "@/app/lib/redux/hooks";
import { verifyOtp } from "@/app/lib/redux/features/auth/authSlice";

export default function VerifyOtpPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-dvh items-center justify-center bg-[#C9704A] p-4">
                    <p className="text-sm font-medium text-white">Loading verification...</p>
                </div>
            }
        >
            <VerifyOtpForm />
        </Suspense>
    );
}

function VerifyOtpForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email")?.trim() ?? "";
    const dispatch = useAppDispatch();
    const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [isVerifying, setIsVerifying] = useState(false);

    // Handle single digit input & auto-focus next
    const handleChange = (element: HTMLInputElement, index: number) => {
        const value = element.value;
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        // Take the last character entered
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Auto-advance to the next input box
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    // Handle Backspace navigation
    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    // Handle pasting the full 6-digit code
    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").trim().slice(0, 6);
        if (!/^\d+$/.test(pastedData)) return;

        const newOtp = [...otp];
        pastedData.split("").forEach((char, idx) => {
            newOtp[idx] = char;
        });
        setOtp(newOtp);

        const nextIndex = Math.min(pastedData.length, 5);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fullOtp = otp.join("");
        if (!email) {
            toast.error("Email address is missing. Please sign up again.");
            return;
        }
        if (fullOtp.length !== 6) {
            toast.error("Please enter the complete 6-digit code.");
            return;
        }

        setIsVerifying(true);
        const result = await dispatch(verifyOtp({ email, otp: fullOtp }));
        setIsVerifying(false);

        if (verifyOtp.fulfilled.match(result)) {
            toast.success("Email verified successfully.");
            router.push("/");
            return;
        }

        toast.error(result.payload ?? "OTP verification failed. Please try again.");
    };

    return (
        <div className="flex min-h-dvh w-full items-center justify-center bg-[#C9704A] p-4 sm:p-6 md:p-8">
            <Card
                className="w-full max-w-[500px] 
          bg-white rounded-3xl md:rounded-[40px] 
          border-[#9F616A]/30 shadow-xl 
          flex flex-col items-center p-6 sm:p-8 md:p-10"
            >
                {/* Safe Illustration */}
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 mb-4 flex items-center justify-center">
                    <Image
                        src="/LockedSecurity.svg"
                        alt="OTP Security Safe"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Heading & Instructions */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 mb-2">
                        OTP Verification
                    </h1>
                    <p className="text-xs sm:text-sm text-[#9F616A] font-medium leading-relaxed max-w-xs mx-auto">
                        Enter the Code sent to your{" "}
                        <span className="font-semibold text-gray-900">
                            {email || "email address"}
                        </span>
                        .
                    </p>
                    {!email && (
                        <p role="alert" className="mt-2 text-xs font-medium text-red-600">
                            Email address is missing. Please return to{" "}
                            <Link href="/sign-up" className="underline">
                                sign up
                            </Link>
                            .
                        </p>
                    )}
                </div>

                {/* OTP Form */}
                <form onSubmit={handleVerify} className="w-full flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <label className="text-[#9F616A] font-bold text-xs sm:text-sm">
                            Enter OTP
                        </label>

                        {/* 6 Digit Input Boxes */}
                        <div className="flex justify-between gap-2 sm:gap-3">
                            {otp.map((data, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    aria-label={`OTP digit ${index + 1}`}
                                    value={data}
                                    disabled={isVerifying}
                                    ref={(el) => {
                                        inputRefs.current[index] = el;
                                    }}
                                    onChange={(e) => handleChange(e.target, index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    onPaste={handlePaste}
                                    className="w-11 h-12 sm:w-14 sm:h-14 bg-gray-100 border border-gray-200 rounded-xl text-center text-lg sm:text-xl font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#C9704A]/50 focus:border-[#C9704A] transition"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Resend Link */}
                    <div className="flex justify-start">
                        <button
                            type="button"
                            onClick={() => console.log("Resend code triggered")}
                            className="text-xs sm:text-sm font-semibold text-[#9F616A] hover:underline"
                        >
                            Resend OTP
                        </button>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isVerifying || !email}
                        className="w-full bg-[#C9704A] text-white font-bold text-base sm:text-lg py-3.5 rounded-full mt-2 hover:bg-[#b05e3b] active:scale-[0.99] transition-all shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isVerifying ? "Verifying..." : "Verify OTP"}
                    </button>
                </form>
            </Card>
        </div>
    );
}