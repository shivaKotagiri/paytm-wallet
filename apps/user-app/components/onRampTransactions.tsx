export default function OnRampTransactions({
  transactions,
}: {
  transactions: {
    id: string;
    amount: number;
    status: "Success" | "Processing" | "Failed";
    provider: string;
    createdAt: Date;
  }[];
}) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="p-6 bg-white shadow dark:bg-gray-800 rounded-xl">
        <h2 className="mb-4 text-xl font-semibold text-gray-800 dark:text-gray-100">
          Recent Transactions
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          No recent transactions
        </p>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    Success:
      "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200",
    Processing:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-800 dark:text-yellow-200",
    Failed: "bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-200",
  };

  return (
    <div className="p-6 bg-white shadow dark:bg-gray-800 rounded-xl">
      <h2 className="mb-4 text-xl font-semibold text-gray-800 dark:text-gray-100">
        Recent Transactions
      </h2>
      <div className="pr-2 space-y-4 overflow-y-auto max-h-96 scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-700"
          >
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {transaction.provider}
              </p>
              <p className="text-xs text-gray-400">
                {transaction.createdAt.toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-base font-medium text-gray-800 dark:text-gray-100">
                ₹{(transaction.amount / 100).toLocaleString()}
              </span>
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColors[transaction.status]}`}
              >
                {transaction.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
