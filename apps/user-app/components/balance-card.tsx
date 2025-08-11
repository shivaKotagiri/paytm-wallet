export default function BalanceCard({ amount, locked}: {
    amount: number,
    locked: number
}) {
    return (
        <div className="p-6 bg-white shadow dark:bg-gray-800 rounded-xl">
            <h2 className="mb-4 text-xl font-semibold text-gray-800 dark:text-gray-100">Balance</h2>
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              <div className="flex justify-between py-2 text-gray-700 dark:text-gray-300">
                <span>Unlocked Balance</span>
                <span>{amount / 100} INR</span>
              </div>
              <div className="flex justify-between py-2 text-gray-700 dark:text-gray-300">
                <span>Total Locked Balance</span>
                <span>{locked / 100} INR</span>
              </div>
              <div className="flex justify-between py-2 text-gray-700 dark:text-gray-300">
                <span>Total Balance</span>
                <span>{(amount + locked) / 100} INR</span>
              </div>
            </div>
        </div>
    )
}