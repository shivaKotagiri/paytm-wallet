import { create } from "zustand";

type BalanceStoreType = {
    balance: number;
    setBalance: (value: number) => void;
    increaseBalance: (amount: number) => void;
    decreaseBalance: (amount: number) => void;
}

export const useBalance = create<BalanceStoreType>((set) => ({
    balance: 0,
    setBalance: (value:number) => set({balance: value}),
    increaseBalance: (amount:number) => set((state) => ({balance: state.balance + amount})),
    decreaseBalance: (amount:number) => set((state) => ({balance: state.balance - amount})),
}));