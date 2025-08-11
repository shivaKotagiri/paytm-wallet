"use server"
import axios from "axios";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "../lib/authOptions";
import prisma from "@repo/db/client";

export default async function createOnRampTransactions(provider: string, amount: number) {
    const session = await getServerSession(authOptions);
    if(!session || !session.user) return { msg: "Unauthenticated Request" };

    const token = Math.random().toString(36).slice(2, 12);

    await prisma.onRampTransaction.create({
        data: {
            token,
            provider,
            amount: amount * 100, // store in paise/cents
            status: "Processing",
            createdAt: new Date(),
            userId: session.user.id
        }
    });

    try {
        await axios.post("http://localhost:3003/hdfcWebhook", {
            token,
            userId: session.user.id,
            amount
        });
        revalidatePath("/transfer");
        return { msg: "Done" }
    } catch (err) {
        console.error(err);
        return { msg: "Webhook failed" }
    }
}
