import { format } from "date-fns";

type Tx = {
  id: string;
  amount: number; 
  timeStamp: string | Date;
  toUser?: { name?: string | null; number?: string | null };
  fromUser?: { name?: string | null; number?: string | null };
  toUserId?: string;
  fromUserId?: string;
};

export default function P2PRecentTransactions({ transactions, currentUserId }: { transactions: Tx[]; currentUserId: string }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow dark:bg-gray-800">
      <h2 className="mb-3 text-lg font-semibold text-gray-800 dark:text-white">Recent Transactions</h2>
      <ul className="divide-y divide-gray-200 dark:divide-gray-700">
        {transactions.map((tx) => (
          <li key={tx.id} className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {tx.fromUserId === currentUserId
                  ? (tx.toUser?.name || tx.toUser?.number || "Unknown")
                  : (tx.fromUser?.name || tx.fromUser?.number || "Unknown")}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {format(new Date(tx.timeStamp), "MMM dd, yyyy HH:mm")}
              </p>
            </div>
            {tx.fromUserId === currentUserId ? (
              <span className="text-sm font-semibold text-red-600">
                -₹{(tx.amount / 100).toLocaleString()}
              </span>
            ) : (
              <span className="text-sm font-semibold text-green-600">
                +₹{(tx.amount / 100).toLocaleString()}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
