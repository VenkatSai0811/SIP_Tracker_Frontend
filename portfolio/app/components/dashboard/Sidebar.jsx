"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, UserIcon, LucideDollarSign, ListIcon, PersonStanding, DollarSign, Wallet, Info, BarChart2, LogOut } from "lucide-react";

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const router = useRouter();
  const pathname = usePathname();

  // Set active item based on current pathname
  useEffect(() => {
    if (pathname.startsWith("/dashboard")) {
      setActiveItem("Dashboard");
    } else if (pathname.startsWith("/investors")) {
      setActiveItem("Investors");
    } else if (pathname.startsWith("/sips")) {
      setActiveItem("Sips");
    } else if (pathname.startsWith("/funds")) {
      setActiveItem("Funds");
    } else if (pathname.startsWith("/analytics")) {
      setActiveItem("Analytics");
    } else if (pathname.startsWith("/about")) {
      setActiveItem("About");
    }
  }, [pathname]);
  
  const handleNavigation = (route) => {
    router.push(route);
  };
  
  const handleLogout = async () => {
    try {
      // Call logout API endpoint to delete token cookie
      const response = await fetch("/api/logout", {
        method: "POST",
      });

      if (response.ok) {
        setActiveItem("Logout");
        router.push("/login");
      } else {
        console.error("Logout failed");
      }
    } catch (error) {
      console.error("Error during logout:", error);
      // Redirect to login anyway as a fallback
      router.push("/login");
    }
  };
  
  return (
    <div className="w-[300px] flex flex-col px-5 py-5 bg-gray-100">
      <div className="font-bold text-2xl mt-4">
        Kfintech
      </div>

      <div className="flex flex-col">
      <div className="text-gray-400">MAIN MENU</div>
      <HeaderItem 
      icon={<LayoutDashboard size={20}/>}
      title="Dashboard"
      activeItem={activeItem}
      setActiveItem={setActiveItem}
      route="/dashboard"
      onNavigate={handleNavigation}
      />

      <HeaderItem 
      icon={<UserIcon size={20}/>}
      title="Investors"
      activeItem={activeItem}
      setActiveItem={setActiveItem}
      route="/investors"
      onNavigate={handleNavigation}
      />

      <HeaderItem 
      icon={<ListIcon size={20}/>}
      title="Sips"
      activeItem={activeItem}
      setActiveItem={setActiveItem}
      route="/sips"
      onNavigate={handleNavigation}
      />
      <HeaderItem 
        icon={<DollarSign size={20}/>}
        title="Funds"
        activeItem={activeItem}
        setActiveItem={setActiveItem}
        route="/funds"
        onNavigate={handleNavigation}
        />
      </div>

<div className="mt-10">
        <HeaderItem 
        icon={<BarChart2 size={20}/>}
        title="Analytics"
        activeItem={activeItem}
        setActiveItem={setActiveItem}
        route="/analytics"
        onNavigate={handleNavigation}
        />

        <HeaderItem 
        icon={<Info size={20}/>}
        title="About"
        activeItem={activeItem}
        setActiveItem={setActiveItem}
        route="/about"
        onNavigate={handleNavigation}
        />

        <HeaderItem 
        icon={<LogOut size={20}/>}
        title="Logout"
        activeItem={activeItem}
        setActiveItem={setActiveItem}
        onNavigate={handleLogout}
        isLogout={true}
        />
      </div>
    </div>

  );
}

function HeaderItem({icon, title, activeItem, setActiveItem, route, onNavigate, isLogout}) {
  const handleClick = () => {
    if (isLogout) {
      // For logout, just call onNavigate which handles logout
      onNavigate();
    } else {
      setActiveItem(title);
      if (route && onNavigate) {
        onNavigate(route);
      }
    }
  };
  
  return (
    <div className={`flex flex-row space-x-3 my-2 cursor-pointer hover:opacity-80 transition-opacity
    ${
      activeItem == title
      ?"font-bold text-black text-lg"
      :"font-medium text-gray-400"
    }`}
    onClick={handleClick}>
      <div>{icon}</div>
      <div>{title}</div>
    </div>
  )
}