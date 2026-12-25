"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { useAppDispatch } from "@/app/lib/redux/hooks";
import { registerUser } from "@/app/lib/redux/features/auth/authSlice";

const signUpSchema = z
    .object({
        firstName: z.string().trim().min(1, "First name is required"),
        lastName: z.string().trim().min(1, "Last name is required"),
        email: z.string().trim().email("Please enter a valid email address"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string().min(1, "Please confirm your password"),
    })
    .refine((values) => values.password === values.confirmPassword, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    });

type SignUpFormValues = z.infer<typeof signUpSchema>;

export default function Page() {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignUpFormValues>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
        mode: "onTouched",
    });

    const onSubmit = async (data: SignUpFormValues) => {
        const result = await dispatch(
            registerUser({
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                password: data.password,
            })
        );

        if (registerUser.fulfilled.match(result)) {
            toast.success("Account created. Check your email for the verification code.");
            router.push(`/verify-otp?email=${encodeURIComponent(data.email)}`);
            return;
        }

        toast.error(result.payload ?? "Registration failed. Please try again.");
    };

    const inputClassName = (hasError: boolean, withToggle = false) =>
        `w-full rounded-lg border bg-gray-100 p-3 text-sm text-gray-900 placeholder:text-gray-400 transition focus:outline-none focus:ring-2 ${
            withToggle ? "pr-11" : ""
        } ${
            hasError
                ? "border-red-500 focus:ring-red-400/50"
                : "border-gray-200 focus:ring-[#C9704A]/50"
        }`;

    return (
        <div className="flex min-h-dvh w-full items-center justify-center bg-[#C9704A] p-4 sm:p-6 md:p-8">
            <Card className="flex w-full max-w-112.5 flex-col rounded-3xl border-[#9F616A]/40 bg-white p-6 shadow-xl md:rounded-[40px] md:p-10">
                <div className="flex flex-col gap-6">
                    <div className="text-center sm:text-left">
                        <div className="mb-4 flex justify-center">
                            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 sm:text-sm">
                                Start your next journey
                            </span>
                        </div>
                        <h1 className="mb-1.5 text-2xl font-bold text-gray-950 sm:text-3xl">
                            Create Account
                        </h1>
                        <p className="text-sm font-medium text-[#9F616A]">
                            Already have an account?{" "}
                            <Link href="/sign-in" className="font-bold uppercase hover:underline">
                                Sign In.
                            </Link>
                        </p>
                    </div>

                    <form
                        className="flex flex-col gap-4"
                        onSubmit={handleSubmit(onSubmit)}
                        noValidate
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="firstName" className="text-xs font-bold text-[#9F616A] sm:text-sm">
                                    First Name*
                                </label>
                                <input
                                    id="firstName"
                                    autoComplete="given-name"
                                    placeholder="Rupayan"
                                    {...register("firstName")}
                                    aria-invalid={Boolean(errors.firstName)}
                                    className={inputClassName(Boolean(errors.firstName))}
                                />
                                {errors.firstName && (
                                    <span className="text-xs font-medium text-red-500">
                                        {errors.firstName.message}
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="lastName" className="text-xs font-bold text-[#9F616A] sm:text-sm">
                                    Last Name*
                                </label>
                                <input
                                    id="lastName"
                                    autoComplete="family-name"
                                    placeholder="Sen"
                                    {...register("lastName")}
                                    aria-invalid={Boolean(errors.lastName)}
                                    className={inputClassName(Boolean(errors.lastName))}
                                />
                                {errors.lastName && (
                                    <span className="text-xs font-medium text-red-500">
                                        {errors.lastName.message}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email" className="text-xs font-bold text-[#9F616A] sm:text-sm">
                                Email Address*
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                {...register("email")}
                                aria-invalid={Boolean(errors.email)}
                                className={inputClassName(Boolean(errors.email))}
                            />
                            {errors.email && (
                                <span className="text-xs font-medium text-red-500">
                                    {errors.email.message}
                                </span>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="password" className="text-xs font-bold text-[#9F616A] sm:text-sm">
                                Password*
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    placeholder="At least 6 characters"
                                    {...register("password")}
                                    aria-invalid={Boolean(errors.password)}
                                    className={inputClassName(Boolean(errors.password), true)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((visible) => !visible)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    aria-pressed={showPassword}
                                    className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 transition hover:text-gray-600 focus-visible:text-[#C9704A]"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {errors.password && (
                                <span className="text-xs font-medium text-red-500">
                                    {errors.password.message}
                                </span>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="confirmPassword"
                                className="text-xs font-bold text-[#9F616A] sm:text-sm"
                            >
                                Confirm Password*
                            </label>
                            <input
                                id="confirmPassword"
                                type={showPassword ? "text" : "password"}
                                autoComplete="new-password"
                                placeholder="Re-enter your password"
                                {...register("confirmPassword")}
                                aria-invalid={Boolean(errors.confirmPassword)}
                                className={inputClassName(Boolean(errors.confirmPassword))}
                            />
                            {errors.confirmPassword && (
                                <span className="text-xs font-medium text-red-500">
                                    {errors.confirmPassword.message}
                                </span>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-2 w-full rounded-full bg-[#C9704A] py-3 text-base font-bold text-white shadow-md transition-all hover:bg-[#b05e3b] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-lg"
                        >
                            {isSubmitting ? "Creating Account..." : "Sign Up"}
                        </button>
                    </form>
                </div>
            </Card>
        </div>
    );
}
