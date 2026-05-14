"use client";

import { useEffect, useState } from "react";
import {
  Wallet,
  AlertCircle,
  Plus,
  X,
} from "lucide-react";

export default function SipsPage() {
  const [sips, setSips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    sip_id: "",
    investor_id: "",
    portfolio_id: "",
    fund_id: "",
    sip_amount: "",
    sip_execution_date: "",
    sip_status: "ACTIVE",
  });

  const [creating, setCreating] = useState(false);

  const fetchSips = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/api/sips", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch SIPs");
      }

      setSips(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSips();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateSip = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/api/sips/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create SIP");
      }

      alert("SIP Created Successfully");

      setIsModalOpen(false);

      setFormData({
        sip_id: "",
        investor_id: "",
        portfolio_id: "",
        fund_id: "",
        sip_amount: "",
        sip_execution_date: "",
        sip_status: "ACTIVE",
      });

      fetchSips();
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-2xl font-semibold text-slate-600">
          Loading SIPs...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-10 rounded-xl bg-red-100 p-6 text-red-700 shadow">
        <div className="flex items-center gap-3">
          <AlertCircle />

          <h2 className="text-xl font-bold">
            Error Loading SIPs
          </h2>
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
            <div className="rounded-xl bg-blue-600 p-3 text-white shadow-lg">
              <Wallet className="h-8 w-8" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-slate-900">
                SIP Management
              </h1>

              <p className="text-slate-600">
                View and manage all SIP plans
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            <Plus size={20} />
            Create SIP
          </button>
        </div>

        {/* Table */}

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          {sips.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No SIPs Found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-6 py-4 text-left">
                      SIP ID
                    </th>

                    <th className="px-6 py-4 text-left">
                      Investor ID
                    </th>

                    <th className="px-6 py-4 text-left">
                      Portfolio ID
                    </th>

                    <th className="px-6 py-4 text-left">
                      Fund ID
                    </th>

                    <th className="px-6 py-4 text-left">
                      SIP Amount
                    </th>

                    <th className="px-6 py-4 text-left">
                      Execution Date
                    </th>

                    <th className="px-6 py-4 text-left">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {sips.map((sip) => (
                    <tr
                      key={sip.sip_id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 font-medium">
                        {sip.sip_id}
                      </td>

                      <td className="px-6 py-4">
                        {sip.investor_id}
                      </td>

                      <td className="px-6 py-4">
                        {sip.portfolio_id}
                      </td>

                      <td className="px-6 py-4">
                        {sip.fund_id}
                      </td>

                      <td className="px-6 py-4 font-semibold text-green-600">
                        ₹
                        {Number(
                          sip.sip_amount
                        ).toLocaleString("en-IN")}
                      </td>

                      <td className="px-6 py-4">
                        {new Date(
                          sip.sip_execution_date
                        ).toLocaleDateString()}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-4 py-2 text-xs font-bold ${
                            sip.sip_status === "ACTIVE"
                              ? "bg-green-100 text-green-700"
                              : sip.sip_status === "PAUSED"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {sip.sip_status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Summary */}

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-lg">
            <p className="text-sm font-semibold text-slate-500">
              Total SIPs
            </p>

            <h2 className="mt-2 text-4xl font-bold text-blue-600">
              {sips.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-lg">
            <p className="text-sm font-semibold text-slate-500">
              Total SIP Amount
            </p>

            <h2 className="mt-2 text-4xl font-bold text-green-600">
              ₹
              {sips
                .reduce(
                  (sum, sip) =>
                    sum + Number(sip.sip_amount || 0),
                  0
                )
                .toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-lg">
            <p className="text-sm font-semibold text-slate-500">
              Active SIPs
            </p>

            <h2 className="mt-2 text-4xl font-bold text-emerald-600">
              {
                sips.filter(
                  (sip) => sip.sip_status === "ACTIVE"
                ).length
              }
            </h2>
          </div>
        </div>
      </div>

      {/* Modal */}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">

          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">

            {/* Header */}

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="text-2xl font-bold text-slate-800">
                Create SIP
              </h2>

              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-2 transition hover:bg-slate-100"
              >
                <X className="h-5 w-5 text-slate-600" />
              </button>
            </div>

            {/* Form */}

            <form
              onSubmit={handleCreateSip}
              className="max-h-[80vh] overflow-y-auto p-6"
            >
              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    SIP ID
                  </label>

                  <input
                    type="text"
                    name="sip_id"
                    value={formData.sip_id}
                    onChange={handleChange}
                    required
                    placeholder="SIP001"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Investor ID
                  </label>

                  <input
                    type="text"
                    name="investor_id"
                    value={formData.investor_id}
                    onChange={handleChange}
                    required
                    placeholder="INV001"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Portfolio ID
                  </label>

                  <input
                    type="text"
                    name="portfolio_id"
                    value={formData.portfolio_id}
                    onChange={handleChange}
                    required
                    placeholder="PORT001"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Fund ID
                  </label>

                  <input
                    type="text"
                    name="fund_id"
                    value={formData.fund_id}
                    onChange={handleChange}
                    required
                    placeholder="FUND001"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    SIP Amount
                  </label>

                  <input
                    type="number"
                    name="sip_amount"
                    value={formData.sip_amount}
                    onChange={handleChange}
                    required
                    placeholder="5000"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Execution Date
                  </label>

                  <input
                    type="date"
                    name="sip_execution_date"
                    value={formData.sip_execution_date}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  SIP Status
                </label>

                <select
                  name="sip_status"
                  value={formData.sip_status}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                >
                  <option value="ACTIVE">
                    ACTIVE
                  </option>

                  <option value="PAUSED">
                    PAUSED
                  </option>

                  <option value="CANCELLED">
                    CANCELLED
                  </option>
                </select>
              </div>

              {/* Footer */}

              <div className="mt-8 flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {creating
                    ? "Creating..."
                    : "Create SIP"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}