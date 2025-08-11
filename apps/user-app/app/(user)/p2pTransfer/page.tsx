/* eslint-disable @typescript-eslint/no-explicit-any */
import BalanceCard from "@repo/ui/balance-card";
import P2PRecentTransactions from "../../../components/p2pRecentTransactions";
import P2PTransferForm from "../../../components/p2pTransferForm";
import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/authOptions";

export default async function P2PTransfer() {
  const session = await getServerSession(authOptions);
  const balance = await prisma.balance.findFirst({
    where: {
      userId: session?.user?.id
    }
  });
  const transactions = await prisma.p2pTransfer.findMany({
    where: {
      OR: [
        { fromUserId: session?.user.id },
        { toUserId: session?.user.id },
      ],
    },
    orderBy: { timeStamp: "desc" },
    include: {
      toUser: { select: { name: true, number: true } },
      fromUser: { select: { name: true, number: true } },
    },
  })
  return (
    <div className="h-screen p-10 overflow-hidden transition-colors bg-gray-50 dark:bg-gray-900">
    <h1 className="mb-6 text-3xl font-bold text-purple-700 dark:text-purple-400">P2P Transfer</h1>
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <P2PTransferForm />
      <div className="flex flex-col gap-6 lg:col-span-2">
        <BalanceCard amount={balance?.amount || 0} locked = {balance?.locked || 0} />
        <P2PRecentTransactions transactions={transactions as any} currentUserId={session?.user?.id || ""} />
      </div>
    </div>
  </div>
  );
}
  