"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import Input from "@/components/Input";
import Button from "@/components/Button";

export const dynamic = "force-dynamic";

export default function ProfilePage() {
  const { data: session } = useSession();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (session?.user) {
      setFormData({
        name: session.user.name || "",
        email: session.user.email || "",
        phone: "",
      });
    }
  }, [session]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock profile update
    setTimeout(() => {
      setMessage("Profile updated successfully!");
      setLoading(false);
      setTimeout(() => setMessage(""), 3000);
    }, 1000);
  };

  if (!session) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile Settings</h1>

      <div className="max-w-2xl">
        <div className="bg-white rounded-lg shadow-md p-8">
          {message && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Account Information */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Account Information</h2>
              <div className="space-y-4">
                <Input
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />

                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled
                />

                <Input
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                />
              </div>
            </div>

            {/* Change Password */}
            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Change Password</h2>
              <div className="space-y-4">
                <Input
                  type="password"
                  label="Current Password"
                  placeholder="••••••••"
                />
                <Input
                  type="password"
                  label="New Password"
                  placeholder="••••••••"
                />
                <Input
                  type="password"
                  label="Confirm Password"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="border-t border-gray-200 pt-6 flex gap-4">
              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </Button>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </div>
          </form>

          {/* Danger Zone */}
          <div className="border-t border-gray-200 mt-8 pt-8">
            <h2 className="text-lg font-bold text-red-600 mb-4">Danger Zone</h2>
            <p className="text-gray-600 mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <Button variant="secondary" className="bg-red-600 hover:bg-red-700 text-white">
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
