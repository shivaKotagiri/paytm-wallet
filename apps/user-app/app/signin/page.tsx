/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { Spiral } from "ldrs/react";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";


export default function SignInPage() {
  
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const error = searchParams.get("error");

  const [mobilenumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const {data: session , status} = useSession();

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

  return (
    <main className="flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-xs p-4 bg-white border border-gray-200 shadow-sm sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl sm:p-6 lg:p-8 rounded-xl dark:border-gray-700 dark:bg-gray-900">
        
        <h1 className="mb-4 text-lg font-semibold text-center text-gray-900 sm:mb-6 sm:text-xl lg:text-2xl dark:text-gray-100">
          Sign in
        </h1>

        {error && (
          <div className="p-3 mb-3 text-xs text-red-600 border border-red-200 rounded-lg sm:mb-4 sm:text-sm bg-red-50 dark:bg-red-900/20 dark:border-red-800">
            Invalid credentials. Please try again.
          </div>
        )}

        <form
          className="space-y-3 sm:space-y-4 lg:space-y-5"
          onSubmit={async (e) => {
            e.preventDefault();
            await signIn("credentials", {
              redirect: true,
              callbackUrl,
              mobilenumber,
              password,
            });
          }}
        >
          <div className="flex flex-col gap-1 sm:gap-2">
            <label htmlFor="phone" className="text-xs font-medium text-gray-700 sm:text-sm lg:text-base dark:text-gray-200">
              Phone number
            </label>
            <input
              id="phone"
              type="text"
              placeholder="1234567890"
              value={mobilenumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="w-full px-3 py-2 text-xs text-black transition-all bg-white border border-gray-300 rounded-lg outline-none sm:px-4 sm:py-3 sm:text-sm lg:text-base focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:ring-indigo-800"
              required
            />
          </div>
          
          <div className="flex flex-col gap-1 sm:gap-2">
            <label htmlFor="password" className="text-xs font-medium text-gray-700 sm:text-sm lg:text-base dark:text-gray-200">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 text-xs text-black transition-all bg-white border border-gray-300 rounded-lg outline-none sm:px-4 sm:py-3 sm:text-sm lg:text-base focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:ring-indigo-800"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full px-4 py-2 text-xs font-medium text-white transition-all bg-indigo-600 rounded-lg sm:py-3 sm:text-sm lg:text-base hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-200 dark:focus:ring-indigo-800 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </form>

        <p className="mt-3 text-xs text-center text-gray-500 sm:mt-4 sm:text-sm dark:text-gray-400">
          dont have an account yet?? {" "}
          <span onClick={() => router.push("/signup")} className="text-[#4F39F6] cursor-pointer hover:underline">Sign Up{" "}</span>
          here
        </p>
      </div>
    </main>
  );
}
