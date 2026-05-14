import Sidebar from "@/app/components/dashboard/Sidebar";
import DashHeader from "@/app/components/DashHeader";

export default function InvestorDetailsLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1">
          <DashHeader />
          <main className="p-6 overflow-auto">{children}</main>
        </div>
      </div>
    </div>
  );
}
