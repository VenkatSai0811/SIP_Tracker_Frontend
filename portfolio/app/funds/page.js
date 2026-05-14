"use client";

import { useEffect, useState } from "react";
import { TrendingUp, AlertCircle, Plus } from "lucide-react";
import CreateFundModal from "@/app/components/CreateFundModal";

export default function FundsPage() {
  const [funds, setFunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchFunds = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8000/api/funds/getAllFunds",
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch funds");
      }

      setFunds(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFunds();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-2xl font-semibold text-slate-600">
          Loading Funds...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-10 rounded-xl bg-red-100 p-6 text-red-700 shadow">
        <div className="flex items-center gap-3">
          <AlertCircle />
          <h2 className="text-xl font-bold">Error Loading Funds</h2>
        </div>

        <p className="mt-3">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}

        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-purple-600 p-3 text-white shadow-lg">
              <TrendingUp className="h-8 w-8" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-slate-900">
                Mutual Funds
              </h1>

              <p className="text-slate-600">View and manage all mutual funds</p>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-700"
          >
            <Plus size={20} />
            Create Fund
          </button>
        </div>

        <CreateFundModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={fetchFunds}
        />

        {/* Table */}

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          {funds.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No Funds Found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-6 py-4 text-left">Fund ID</th>

                    <th className="px-6 py-4 text-left">AMC ID</th>

                    <th className="px-6 py-4 text-left">AMC Name</th>

                    <th className="px-6 py-4 text-left">Fund Name</th>

                    <th className="px-6 py-4 text-left">Category</th>

                    <th className="px-6 py-4 text-left">Current NAV</th>
                  </tr>
                </thead>

                <tbody>
                  {funds.map((fund) => (
                    <tr
                      key={fund.fund_id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 font-medium">{fund.fund_id}</td>

                      <td className="px-6 py-4">{fund.amc_id}</td>

                      <td className="px-6 py-4">{fund.amc_name}</td>

                      <td className="px-6 py-4 font-semibold">
                        {fund.fund_name}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full bg-purple-100 px-4 py-2 text-xs font-bold text-purple-700">
                          {fund.fund_category}
                        </span>
                      </td>

                      <td className="px-6 py-4 font-bold text-green-600">
                        ₹{Number(fund.current_nav).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Summary */}

        {funds.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold text-slate-500">
                Total Funds
              </p>

              <h2 className="mt-2 text-4xl font-bold text-purple-600">
                {funds.length}
              </h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold text-slate-500">
                Average NAV
              </p>

              <h2 className="mt-2 text-4xl font-bold text-green-600">
                ₹
                {(
                  funds.reduce(
                    (sum, fund) => sum + Number(fund.current_nav || 0),
                    0,
                  ) / funds.length
                ).toFixed(2)}
              </h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold text-slate-500">Categories</p>

              <h2 className="mt-2 text-4xl font-bold text-blue-600">
                {[...new Set(funds.map((fund) => fund.fund_category))].length}
              </h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
