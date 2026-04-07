"use client";

import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "loading") return;

    // Check if user is authenticated and is admin
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    // Check if user has admin role
    if ((session?.user as any)?.role !== "admin") {
      router.push("/");
      return;
    }

    setIsLoading(false);
  }, [status, router, session]);

  if (isLoading || status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading admin panel...</p>
      </div>
    );
  }

  if (!session) return null;

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: "📊" },
    { href: "/admin/rooms", label: "Rooms", icon: "🏨" },
    { href: "/admin/bookings", label: "Bookings", icon: "🗓️" },
    { href: "/admin/users", label: "Users", icon: "👥" },
    { href: "/admin/settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-800 shadow-lg text-white">
          {/* Logo */}
          <div className="p-6 border-b border-gray-700">
            <Link href="/admin" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center font-bold">
                A
              </div>
              <div>
                <p className="font-bold text-lg">HotelHub</p>
                <p className="text-xs text-gray-400">Admin Panel</p>
              </div>
            </Link>
          </div>

          {/* User Info */}
          <div className="p-6 border-b border-gray-700">
            <p className="font-semibold text-gray-100">{session.user?.name}</p>
            <p className="text-xs text-gray-400">{session.user?.email}</p>
            <p className="text-xs text-blue-400 mt-2 font-semibold">Admin</p>
          </div>

          {/* Navigation */}
          <nav className="p-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer Links */}
          <div className="absolute bottom-0 w-64 p-4 border-t border-gray-700">
            <Link
              href="/"
              className="flex items-center space-x-2 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors text-sm"
            >
              <span>🏠</span>
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 pb-20">
          {/* Top Bar */}
          <div className="bg-gray-800 border-b border-gray-700 sticky top-0 z-40">
            <div className="px-8 py-4 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white capitalize">
                  {pathname?.split("/").pop()?.replace(/[_-]/g, " ") || "Admin"}
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <button className="text-gray-300 hover:text-white transition-colors">
                  🔔
                </button>
                <button className="text-gray-300 hover:text-white transition-colors">
                  ⚙️
                </button>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <main className="px-8 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
