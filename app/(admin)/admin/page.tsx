"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface DashboardStats {
  totalRooms: number;
  totalBookings: number;
  totalUsers: number;
  revenue: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalRooms: 0,
    totalBookings: 0,
    totalUsers: 0,
    revenue: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch dashboard stats
    const fetchStats = async () => {
      try {
        const [roomsRes, bookingsRes, usersRes] = await Promise.all([
          fetch('/api/rooms'),
          fetch('/api/bookings'),
          fetch('/api/users')
        ]);

        const roomsData = await roomsRes.json();
        const bookingsData = await bookingsRes.json();
        const usersData = await usersRes.json();

        // Calculate revenue from bookings
        const totalRevenue = bookingsData.reduce((sum: number, booking: any) => 
          sum + (booking.totalPrice || 0), 0
        );

        setStats({
          totalRooms: roomsData.length,
          totalBookings: bookingsData.length,
          totalUsers: usersData.length,
          revenue: totalRevenue,
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        // Fallback to zeros if API fails
        setStats({
          totalRooms: 0,
          totalBookings: 0,
          totalUsers: 0,
          revenue: 0,
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return <div className="text-center text-gray-400">Loading...</div>;
  }

  const statCards = [
    {
      label: "Total Rooms",
      value: stats.totalRooms,
      icon: "🏨",
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Total Bookings",
      value: stats.totalBookings,
      icon: "🗓️",
      color: "from-green-500 to-green-600",
    },
    {
      label: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "Revenue",
      value: `₹ ${stats.revenue.toLocaleString()}`,
      icon: "💰",
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${card.color} rounded-lg p-6 text-white shadow-lg`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-200 text-sm">{card.label}</p>
                <p className="text-3xl font-bold mt-2">{card.value}</p>
              </div>
              <span className="text-4xl">{card.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      {/* <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/admin/rooms/add"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center"
          >
            Add New Room
          </Link>
          <Link
            href="/admin/rooms"
            className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center"
          >
            View All Rooms
          </Link>
          <Link
            href="/admin/bookings"
            className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center"
          >
            View Bookings
          </Link>
        </div>
      </div> */}

      {/* Recent Activity */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-white mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-700">
            <div>
              <p className="text-white font-medium">New booking received</p>
              <p className="text-gray-400 text-sm">Room #5 - Deluxe Suite</p>
            </div>
            <span className="text-xs text-gray-500">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-700">
            <div>
              <p className="text-white font-medium">User registration</p>
              <p className="text-gray-400 text-sm">john@example.com</p>
            </div>
            <span className="text-xs text-gray-500">5 hours ago</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-white font-medium">Room updated</p>
              <p className="text-gray-400 text-sm">Room #12 - Twin Bed</p>
            </div>
            <span className="text-xs text-gray-500">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}
