"use client"
import { useState } from "react";
import createOnRampTransactions from "../actions/createOnRampTransactions";
import { useRouter } from "next/navigation";

export default function AddMoney() {
    const router = useRouter();
    const [provider, setProvider] = useState<string>("");
    const [amount, setAmount] = useState<number>(0);
    const [bank, setBank] = useState<string>("HDFC Bank");
    return (
        <div className="flex flex-col gap-4 p-6 bg-white shadow dark:bg-gray-800 rounded-xl h-fit">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Add Money</h2>
            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="p-3 border border-gray-300 rounded-lg outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-purple-500"
            />
            <select
                value={bank}
                onChange={(e) => {
                    const value = e.target.value;
                    setBank(value);
                    setProvider(value);
                }}
                className="p-3 border border-gray-300 rounded-lg outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-purple-500"
            >
                <option value={"HDFC Bank"}>HDFC Bank</option>
                <option value={"SBI Bank"}>SBI Bank</option>
                <option value={"AXIS Bank"}>AXIS Bank</option>
                
            </select>
            <button
                onClick={async (e) => {
                    if(amount <= 0) {
                        e.preventDefault();
                        alert("Please enter an amount greater than 0");
                        return;
                    }
                    await createOnRampTransactions(provider, amount);
                    router.refresh();
                }}
                className="py-3 font-medium text-center text-white transition bg-purple-600 rounded-lg hover:bg-purple-700">
                Add Money
            </button>
        </div>
    )
}