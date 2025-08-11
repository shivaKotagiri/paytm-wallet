/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useState, useTransition, useEffect } from "react";
import Input from "@repo/ui/input";
import { createUser } from "../../actions/signup";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Spiral } from 'ldrs/react'
import 'ldrs/react/Spiral.css'

export default function Signup() {
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const { data: session, status } = useSession();

    useEffect(() => {
        if (status === "authenticated") router.push("/dashboard");
    }, [status, router]);

    if (status === "loading") {
        return (
            <div className="flex items-center justify-center min-h-screen p-4">
                <div className="text-center">
                    <Spiral size="40" speed="0.9" color="black" />
                    <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">Loading...</p>
                </div>
            </div>
        );
    }

    if (status === "authenticated") {
        return null;
    }

    function handleSubmit() {
        startTransition(async () => {
            const res = await createUser(email, name, password, phoneNumber);
            if (res.success) {
                setSuccess("User created successfully! Please try logging in from the login page.");
                setEmail("");
                setPassword("");
                setName("");
                setPhoneNumber("");
                setError("");
            } else {
                setError("Something went wrong. Please check your credentials and try again.");
                setSuccess("");
            }
        });
    }

    return (
        <div className="flex items-center justify-center min-h-screen px-4 transition-colors duration-500 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800">
            
            <div className="w-full max-w-sm p-6 space-y-4 bg-white border border-gray-200 shadow-2xl sm:max-w-md lg:max-w-lg xl:max-w-xl sm:p-8 lg:p-10 sm:space-y-6 dark:bg-gray-900 rounded-2xl sm:rounded-3xl dark:border-gray-700">
                
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-indigo-600 sm:text-3xl lg:text-4xl dark:text-indigo-400">
                        Create Account
                    </h2>
                    <p className="mt-2 text-xs text-gray-600 sm:text-sm dark:text-gray-400">
                        Join us and start managing your wallet
                    </p>
                </div>

                <div className="space-y-4 sm:space-y-5">
                    <Input setChange={setName} type="text" name="Full Name" placeholder="John Doe" />
                    <Input setChange={setEmail} type="email" name="Email" placeholder="johndoe@gmail.com" />
                    <Input setChange={setPhoneNumber} type="tel" name="Phone Number" placeholder="+91 1234567890" />
                    <Input setChange={setPassword} type="password" name="Password" placeholder="••••••••" />
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={isPending}
                    className="w-full py-3 text-sm font-medium text-white transition-all bg-indigo-600 rounded-lg sm:py-4 sm:text-base dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-400 focus:ring-4 focus:ring-indigo-200 dark:focus:ring-indigo-800 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                    {isPending ? (
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                            Creating Account...
                        </div>
                    ) : (
                        "Sign Up"
                    )
                    }
                </button>

                {success && (
                    <div className="p-3 text-sm text-center text-green-700 border border-green-200 rounded-lg bg-green-50 dark:text-green-400 dark:bg-green-900/20 dark:border-green-800">
                        {success}
                    </div>
                )}
                
                {error && (
                    <div className="p-3 text-sm text-center text-red-700 border border-red-200 rounded-lg bg-red-50 dark:text-red-400 dark:bg-red-900/20 dark:border-red-800">
                        {error}
                    </div>
                )}

                <div className="flex flex-col items-center justify-center gap-1 pt-4 text-xs text-center text-gray-700 border-t border-gray-200 sm:flex-row sm:gap-2 sm:text-sm dark:text-gray-300 dark:border-gray-700">
                    <span>Already have an account?</span>
                    <button
                        onClick={() => router.push("/api/auth/signin?callbackUrl=/dashboard")}
                        className="font-medium text-indigo-600 transition-colors dark:text-indigo-400 hover:underline focus:outline-none focus:underline"
                    >
                        Sign in
                    </button>
                </div>
            </div>
        </div>
    );
}