"use client";

import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setStatusMessage(
      `Signed in preview for ${email}. Customer order tracking is ready to connect.`
    );
  };

  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
        <span className="block text-center text-xs font-semibold uppercase tracking-widest text-amber-700">
          Sofa Store Portal
        </span>
        <h1 className="text-3xl font-bold text-stone-900 text-center mt-2">
          Welcome Back
        </h1>

        <p className="text-stone-500 text-center mt-2 text-sm">
          Sign in to view your custom sofa orders and saved tables.
        </p>

        {statusMessage && (
          <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
            {statusMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium text-stone-700 mb-2"
            >
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-stone-700 mb-2"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber-700 text-white font-semibold py-3 rounded-lg hover:bg-amber-600 transition cursor-pointer"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-stone-600 mt-6">
          Just browsing?{" "}
          <Link
            href="/collection"
            className="text-amber-700 font-semibold hover:underline"
          >
            Explore Collection
          </Link>
        </p>
      </div>
    </main>
  );
}
