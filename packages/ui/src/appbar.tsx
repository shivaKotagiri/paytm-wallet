"use client";
import { Wallet, LogIn, LogOut, User2 } from "lucide-react";
import { signIn, signOut, useSession } from "next-auth/react";
import ThemeToggle from "./themetoggle";

export default function AppBar() {
  const { data: session, status } = useSession();

  const handleAuth = () => {
    return status === "authenticated"
      ? signOut()
      : signIn(undefined, { callbackUrl: "/dashboard" });
  };

  return (
    <nav className="flex flex-wrap items-center justify-between w-full px-4 py-3 transition-colors bg-indigo-600 shadow-md sm:px-6 dark:bg-indigo-800">
      <div className="flex items-center gap-2 text-xl font-semibold text-white">
        <div className="flex items-center space-x-1">
          <div className="flex-shrink-0 p-2 bg-indigo-600 rounded-lg">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <div className="hidden sm:block">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Paytm Wallet
            </h2>
            <p className="text-xs text-gray-200 dark:text-gray-400">
              Manage your funds
            </p>
          </div>
          <div className="font-medium text-md sm:hidden">Paytm Wallet</div>
        </div>
      </div>

      <div className="flex gap-2 mt-2 item-center sm:gap-5 sm:mt-0">
        {status === "authenticated" && (
          <div className="items-center hidden gap-2 text-white sm:flex">
            <User2 className="w-5 h-5" />
            <span className="text-sm">{session.user?.name || "User"}</span>
          </div>
        )}
        <ThemeToggle />
        <button
          onClick={handleAuth}
          disabled={status === "loading"}
          className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-indigo-600 transition-all bg-white rounded-lg hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "loading" ? (
            "..."
          ) : status === "authenticated" ? (
            <>
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </>
          ) : (
            <>
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Sign In</span>
            </>
          )}
        </button>
      </div>
    </nav>
  );
}
