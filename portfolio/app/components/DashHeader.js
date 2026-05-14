"use client";
import { useState } from "react";
import { Bell, ChevronDown } from "lucide-react";

export default function DashHeader() {
  const [view, setView] = useState("full");

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
      <div className="space-y-1">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Analytics
        </p>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex rounded-full bg-slate-100 p-1 text-sm text-slate-600">
          <button
            type="button"
            onClick={() => setView("full")}
            className={`rounded-full px-4 py-2 transition ${
              view === "full"
                ? "bg-white text-slate-900 shadow-sm"
                : "hover:bg-slate-200"
            }`}
          >
            Full Statistics
          </button>
          <button
            type="button"
            onClick={() => setView("summary")}
            className={`rounded-full px-4 py-2 transition ${
              view === "summary"
                ? "bg-white text-slate-900 shadow-sm"
                : "hover:bg-slate-200"
            }`}
          >
            Results Summary
          </button>
        </div>

        <button
          type="button"
          className="rounded-full bg-slate-100 p-3 text-slate-600 hover:bg-slate-200"
        >
          <Bell size={18} />
        </button>

        <div className="flex items-center gap-3 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
            S
          </div>
          <div className="min-w-[100px]">
            <p className="font-semibold">Sai</p>
            <p className="text-xs text-slate-500">Admin</p>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}
