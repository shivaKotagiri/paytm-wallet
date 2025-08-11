import AddMoney from "../../../components/addmoney";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/authOptions";
import prisma from "@repo/db/client";
import BalanceCard from "../../../components/balance-card";
import OnRampTransactions from "../../../components/onRampTransactions";

export default async function TransferPage() {
  const session = await getServerSession(authOptions);
  const balance = await prisma.balance.findFirst({
    where: {
      userId: session?.user?.id
    }
  });

  const transactions = await prisma.onRampTransaction.findMany({
    where: {
      userId: session?.user.id,
    }, 
    select: {
      id: true,
      provider: true,
      createdAt: true,
      amount: true, 
      status: true
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  return (
    <div className="h-screen p-10 overflow-hidden transition-colors bg-gray-50 dark:bg-gray-900">
      <h1 className="mb-6 text-3xl font-bold text-purple-700 dark:text-purple-400">Transfer</h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <AddMoney />
        <div className="flex flex-col gap-6 lg:col-span-2">
          <BalanceCard amount={balance?.amount || 0} locked = {balance?.locked || 0} />
          <OnRampTransactions transactions={transactions} />
        </div>
      </div>
    </div>
  );
}
