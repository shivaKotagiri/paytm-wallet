"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Home, CreditCard, Send, ArrowUpRight } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/transactions", label: "Transactions", icon: CreditCard },
    { href: "/transfer", label: "Transfer", icon: Send },
    { href: "/p2pTransfer", label: "P2P Transfer", icon: ArrowUpRight},
  ];

  return (
    <div className="min-h-svh">
      <button
        onClick={() => setOpen(!open)}
        className="fixed z-40 p-2 text-gray-700 transition-all duration-200 bg-white border border-gray-200 rounded-lg shadow-lg lg:hidden top-20 left-4 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
        aria-label="Toggle menu"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 transition-opacity duration-300 bg-black/50 lg:hidden backdrop-blur-sm"
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed top-16 bottom-0 left-0 z-40
          lg:relative lg:top-0 lg:bottom-0 lg:inset-auto lg:z-auto lg:transform-none lg:translate-x-0 lg:shrink-0 lg:h-[calc(100vh-4rem)]
          w-64 lg:w-64 xl:w-72
          bg-white dark:bg-gray-800 
          border-r border-gray-200 dark:border-gray-700
          transform transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col min-h-screen overflow-y-auto
        `}
      >

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto lg:p-6">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center px-4 py-3 space-x-3 text-sm font-medium text-gray-700 transition-all duration-200 rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 active:bg-gray-200 dark:active:bg-gray-600 group focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <IconComponent className="w-5 h-5 text-gray-500 transition-colors duration-200 dark:text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                <span className="transition-colors duration-200 group-hover:text-gray-900 dark:group-hover:text-white">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200 lg:p-6 dark:border-gray-700">
          <div className="text-xs text-center text-gray-500 dark:text-gray-400">
            <p>&copy; 2024 Paytm Wallet</p>
            <p className="mt-1">Secure & Fast</p>
          </div>
        </div>
      </aside>
    </div>
  );
}