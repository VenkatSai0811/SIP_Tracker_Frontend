"use client";

import { useEffect, useState } from "react";
import {
  Users,
  AlertCircle,
  Plus,
  X,
} from "lucide-react";

export default function InvestorsPage() {
  const [investors, setInvestors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    investor_id: "",
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    pan_number: "",
    password: "",
  });

  const [creating, setCreating] = useState(false);

  const fetchInvestors = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/api/investors", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch investors");
      }

      const data = await response.json();

      setInvestors(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvestors();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateInvestor = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/api/investors/",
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
        throw new Error(data.message || "Failed to create investor");
      }

      alert("Investor Created Successfully");

      setIsModalOpen(false);

      setFormData({
        investor_id: "",
        first_name: "",
        last_name: "",
        email: "",
        phone_number: "",
        pan_number: "",
        password: "",
      });

      fetchInvestors();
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
          Loading Investors...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-10 rounded-xl bg-red-100 p-6 text-red-700 shadow">
        <div className="flex items-center gap-3">
          <AlertCircle />
          <h2 className="text-xl font-bold">Error Loading Investors</h2>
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
              <Users className="h-8 w-8" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-slate-900">
                Investors
              </h1>

              <p className="text-slate-600">
                View and manage all investors
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            <Plus size={20} />
            Create Investor
          </button>
        </div>

        {/* Table */}

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          {investors.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No Investors Found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-6 py-4 text-left">
                      Investor ID
                    </th>

                    <th className="px-6 py-4 text-left">
                      First Name
                    </th>

                    <th className="px-6 py-4 text-left">
                      Last Name
                    </th>

                    <th className="px-6 py-4 text-left">
                      Email
                    </th>

                    <th className="px-6 py-4 text-left">
                      Phone Number
                    </th>

                    <th className="px-6 py-4 text-left">
                      PAN Number
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {investors.map((investor) => (
                    <tr
                      key={investor.investor_id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 font-medium">
                        {investor.investor_id}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 font-bold text-white">
                            {investor.first_name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <span className="font-semibold">
                            {investor.first_name}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        {investor.last_name}
                      </td>

                      <td className="px-6 py-4 text-blue-600">
                        {investor.email}
                      </td>

                      <td className="px-6 py-4">
                        {investor.phone_number}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700">
                          {investor.pan_number}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Summary Cards */}

        {investors.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold text-slate-500">
                Total Investors
              </p>

              <h2 className="mt-2 text-4xl font-bold text-blue-600">
                {investors.length}
              </h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold text-slate-500">
                Unique PAN Cards
              </p>

              <h2 className="mt-2 text-4xl font-bold text-green-600">
                {
                  [...new Set(
                    investors.map(
                      (investor) => investor.pan_number
                    )
                  )].length
                }
              </h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold text-slate-500">
                Registered Emails
              </p>

              <h2 className="mt-2 text-4xl font-bold text-purple-600">
                {
                  investors.filter(
                    (investor) => investor.email
                  ).length
                }
              </h2>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">

          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">

            {/* Header */}

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="text-2xl font-bold text-slate-800">
                Create Investor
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
              onSubmit={handleCreateInvestor}
              className="max-h-[80vh] overflow-y-auto p-6"
            >
              <div className="grid gap-5 md:grid-cols-2">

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
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="INV001"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    First Name
                  </label>

                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="John"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Last Name
                  </label>

                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="Doe"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone Number
                  </label>

                  <input
                    type="text"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="9876543210"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    PAN Number
                  </label>

                  <input
                    type="text"
                    name="pan_number"
                    value={formData.pan_number}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 uppercase outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="ABCDE1234F"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="Enter Password"
                />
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
                    : "Create Investor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}