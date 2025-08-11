"use server";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import prisma from "@repo/db/client";

export default async function p2pTransferAction(toUserPhoneNumber: string, amount: number) {
    const session = await getServerSession(authOptions);
    const fromUser = session?.user;

    if(!fromUser) return { msg: "Invalid User or User not authenticated" }
    const toUser = await prisma.user.findUnique({
        where: {
            number: toUserPhoneNumber
        }
    });

    if(!toUser) return { msg: "User not Found" }
    await prisma.$transaction(async (txn) => {
        await txn.$queryRaw `SELECT * FROM "Balance" WHERE "userId" = ${fromUser.id} FOR UPDATE`
        const fromBalance = await txn.balance.findUnique({
            where: {
                userId: fromUser.id
            }
        });

        if(!fromBalance || fromBalance.amount < amount) {
            throw new Error("Insufficient Amount");
            return;
        }

        await txn.balance.update({
            where: {
                userId: fromUser.id,
            },
            data: {
                amount: {
                    decrement: amount * 100
                }
            }
        });

        await txn.balance.upsert({
            where: {
                userId: toUser.id,
            },
            update: { amount: { increment: amount * 100 } },
            create: { userId: toUser.id, amount: amount * 100, locked: 0 }
        });

        await txn.p2pTransfer.create({
            data: {
                amount: amount * 100,
                timeStamp: new Date(),
                fromUserId: fromUser.id,
                toUserId: toUser.id
            }
        })
    });
    return { msg: "Money Transfered Successfully" };
}