"use client";
import { useState } from "react";
import p2pTransferAction from "../actions/p2ptransfer";

export default function P2PTransferForm() {
  const [number, setNumber] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);

  const handleSend = async () => {
    if (!number || !amount || Number(amount) <= 0) {
      alert("Enter valid number and amount");
      return;
    }
    const res = await p2pTransferAction(number, amount)
    alert(res.msg);
    setNumber("");
    setAmount(0);
  };

  return (
    <div className="w-full p-6 bg-white shadow-lg h-fit dark:bg-gray-800 rounded-2xl">
      <h2 className="mb-6 text-xl font-semibold text-gray-800 dark:text-gray-100">
        Send Money
      </h2>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Recipient Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="p-3 border border-gray-300 rounded-lg outline-none dark:border-gray-700 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="p-3 border border-gray-300 rounded-lg outline-none dark:border-gray-700 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={handleSend}
          className="w-full px-4 py-3 font-medium text-white transition-colors bg-purple-600 rounded-lg hover:bg-purple-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
