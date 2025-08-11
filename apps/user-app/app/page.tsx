"use client";
import { useBalance } from "@repo/store/useBalance";
import { useState } from "react";

export default function HomePage() {
  const { balance, increaseBalance, setBalance } = useBalance();
  const [amount, setAmount] = useState<number>(0);

  return (
    <main className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="w-full max-w-md p-6 space-y-6 bg-white shadow-lg dark:bg-gray-800 rounded-xl">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Welcome to Your Wallet</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Current Balance</p>
          <div className="mt-2 text-4xl font-bold text-black dark:text-white">₹{ balance }</div>
        </div>
        <div className="space-y-4">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="Enter amount"
            className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-md dark:border-gray-700 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <div className="flex gap-4">
            <button
              onClick={() => setBalance(amount)}
              className="flex-1 py-2 text-white transition bg-indigo-600 rounded-md hover:bg-indigo-700"
            >
              Set Balance
            </button>
            <button
              onClick={() => increaseBalance(100)}
              className="flex-1 py-2 text-white transition bg-green-600 rounded-md hover:bg-green-700"
            >
              Add ₹100
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
