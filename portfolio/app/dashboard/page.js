"use client";

import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
} from "recharts";

export default function Dashboard() {

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {

    const fetchTransactions = async () => {

      try {

        const response = await fetch(
          "http://localhost:8000/api/sips/transactions/all"
        );

        const data = await response.json();

        const sortedTransactions = data.sort(
          (a, b) =>
            new Date(b.purchase_date) -
            new Date(a.purchase_date)
        );

        setTransactions(sortedTransactions);

      } catch (error) {
        console.log(error);
      }
    };

    fetchTransactions();

  }, []);

  const recentTransactions =
    transactions.slice(0, 2);

  const totalInvestments =
    transactions.reduce(
      (total, txn) =>
        total + Number(txn.invested_amount),
      0
    );

  const activeSIPs =
    [...new Set(
      transactions.map((txn) => txn.sip_id)
    )].length;

  const totalUnits =
    transactions.reduce(
      (total, txn) =>
        total + Number(txn.units_purchased),
      0
    );

  const totalFunds =
    [...new Set(
      transactions.map((txn) => txn.fund_id)
    )].length;

  const graphData = transactions
    .slice(0, 6)
    .reverse()
    .map((txn) => ({
      date: txn.purchase_date.slice(5, 10),
      amount: Number(txn.invested_amount),
      units: Number(txn.units_purchased),
    }));

  const investmentColors = [
    "#22c55e",
    "#3b82f6",
    "#f97316",
    "#a855f7",
    "#ef4444",
    "#14b8a6",
  ];

  const unitColors = [
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
    "#f59e0b",
    "#10b981",
    "#6366f1",
  ];

  return (

    <div className="flex flex-col gap-8 max-w-[1600px] w-full mx-auto mt-8">

      {/* Analytics Cards */}

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 min-w-0">

        {/* Total Investments */}

       <div className="w-[150px] h-[100px] min-w-[150px] min-h-[100px]">

          <p className="text-gray-500 text-sm mb-2">
            Total Investments
          </p>

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-3xl font-bold">
                ₹{totalInvestments.toLocaleString()}
              </h1>

              <p className="text-sm text-green-600 mt-2">
                Live investment amount
              </p>

            </div>

            <div className="w-36 h-24">

              <ResponsiveContainer width="100%" height="100%">

                <BarChart data={graphData}>

                  <Bar
                    dataKey="amount"
                    radius={[8, 8, 0, 0]}
                  >

                    {graphData.map((entry, index) => (

                      <Cell
                        key={index}
                        fill={
                          investmentColors[
                            index %
                            investmentColors.length
                          ]
                        }
                      />

                    ))}

                  </Bar>

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        {/* Active SIPs */}

        <div className="bg-white p-6 rounded-[30px] shadow-xl">

          <p className="text-gray-500 text-sm mb-2">
            Active SIPs
          </p>

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-3xl font-bold">
                {activeSIPs}
              </h1>

              <p className="text-sm text-blue-600 mt-2">
                Running SIP accounts
              </p>

            </div>

            <div className="w-36 h-24">

              <ResponsiveContainer width="100%" height="100%">

                <LineChart data={graphData}>

                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#3b82f6"
                    strokeWidth={4}
                    dot={false}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        {/* Units Purchased */}

        <div className="bg-white p-6 rounded-[30px] shadow-xl">

          <p className="text-gray-500 text-sm mb-2">
            Units Purchased
          </p>

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-3xl font-bold">
                {totalUnits.toFixed(2)}
              </h1>

              <p className="text-sm text-purple-600 mt-2">
                Total purchased units
              </p>

            </div>

            <div className="w-36 h-24">

              <ResponsiveContainer width="100%" height="100%">

                <BarChart data={graphData}>

                  <Bar
                    dataKey="units"
                    radius={[8, 8, 0, 0]}
                  >

                    {graphData.map((entry, index) => (

                      <Cell
                        key={index}
                        fill={
                          unitColors[
                            index %
                            unitColors.length
                          ]
                        }
                      />

                    ))}

                  </Bar>

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        {/* Mutual Funds */}

        <div className="bg-white p-6 rounded-[30px] shadow-xl">

          <p className="text-gray-500 text-sm mb-2">
            Mutual Funds
          </p>

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-3xl font-bold">
                {totalFunds}
              </h1>

              <p className="text-sm text-orange-600 mt-2">
                Distinct funds invested
              </p>

            </div>

            <div className="w-36 h-24">

              <ResponsiveContainer width="100%" height="100%">

                <LineChart data={graphData}>

                  <Line
                    type="monotone"
                    dataKey="units"
                    stroke="#f97316"
                    strokeWidth={4}
                    dot={false}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

      </div>

      {/* Recent Transactions */}

      <div className="bg-white p-6 rounded-[30px] shadow-xl">

        <h1 className="text-2xl font-bold mb-6">
          Recent Transactions
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {recentTransactions.map((txn) => (

            <div
              key={txn.transaction_id}
              className="border rounded-2xl p-5 bg-gray-50"
            >

              <div className="flex justify-between items-center mb-3">

                <div>

                  <p className="text-sm text-gray-500">
                    {txn.sip_id}
                  </p>

                  <p className="font-semibold">
                    {txn.investor_id}
                  </p>

                </div>

                <div className="text-green-600 font-bold text-lg">
                  ₹{txn.invested_amount}
                </div>

              </div>

              <p className="text-sm text-gray-500">
                {txn.purchase_date.slice(0, 10)}
              </p>

            </div>
          ))}

        </div>

      </div>

      {/* All Transactions */}

      <div className="bg-white p-6 rounded-[30px] shadow-xl">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-2xl font-bold">
            All Transactions
          </h1>

          <input
            type="text"
            placeholder="Search"
            className="border px-4 py-2 rounded-xl outline-none"
          />

        </div>

        <div className="overflow-x-auto">

          <table className="w-full table-fixed text-left">

            <thead className="text-gray-500 border-b bg-gray-50">

              <tr>
                <th className="py-4 px-3">Txn ID</th>
                <th className="py-4 px-3">SIP ID</th>
                <th className="py-4 px-3">Investor ID</th>
                <th className="py-4 px-3">Fund ID</th>
                <th className="py-4 px-3">Amount</th>
                <th className="py-4 px-3">NAV</th>
                <th className="py-4 px-3">Units</th>
                <th className="py-4 px-3">Date</th>
              </tr>

            </thead>

            <tbody>

              {transactions.map((txn) => (

                <tr
                  key={txn.transaction_id}
                  className="border-b"
                >

                  <td className="py-4 px-3">
                    {txn.transaction_id}
                  </td>

                  <td className="px-3">
                    {txn.sip_id}
                  </td>

                  <td className="px-3">
                    {txn.investor_id}
                  </td>

                  <td className="px-3">
                    {txn.fund_id}
                  </td>

                  <td className="px-3 font-medium text-green-600">
                    ₹{txn.invested_amount}
                  </td>

                  <td className="px-3">
                    ₹{txn.nav_at_purchase}
                  </td>

                  <td className="px-3">
                    {txn.units_purchased}
                  </td>

                  <td className="px-3">
                    {txn.purchase_date.slice(0, 10)}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}