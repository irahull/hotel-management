"use client";

import { useState } from "react";
import { toast } from "sonner";
import Button from "@/components/Button";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          toast.info("You're already subscribed to our newsletter! 📬");
        } else {
          toast.error(data.error || "Failed to subscribe");
        }
      } else {
        toast.success("✨ Successfully subscribed! Check your email for updates.");
        setEmail("");
      }
    } catch (error) {
      console.error("Newsletter error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-6">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        disabled={isLoading}
        className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-lg disabled:opacity-50"
        required
      />
      <Button 
        type="submit"
        disabled={isLoading}
        className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap px-8 font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Subscribing..." : "Subscribe"}
      </Button>
    </form>
  );
}
