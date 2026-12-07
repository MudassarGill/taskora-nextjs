"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  API_URL,
  fetchCurrentUser,
  loginUser,
  registerUser,
} from "@/lib/api";

const TOKEN_STORAGE_KEY = "sofa_store_token";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const savedToken = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!savedToken) return;

    fetchCurrentUser(savedToken)
      .then((user) => setCurrentUser(user))
      .catch(() => {
        window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const authData =
        mode === "register"
          ? await registerUser({ name, email, password })
          : await loginUser({ email, password });

      window.localStorage.setItem(TOKEN_STORAGE_KEY, authData.access_token);
      setCurrentUser(authData.user);
      setPassword("");
    } catch (err) {
      setErrorMessage(
        err.message === "Failed to fetch"
          ? `Could not connect to FastAPI backend at ${API_URL}. Make sure uvicorn is running.`
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    setCurrentUser(null);
    setEmail("");
    setPassword("");
    setName("");
  };

  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
        <span className="block text-center text-xs font-semibold uppercase tracking-widest text-amber-700">
          Sofa Store Portal
        </span>

        {currentUser ? (
          <div className="text-center mt-4">
            <h1 className="text-3xl font-bold text-stone-900">
              Hello, {currentUser.name}
            </h1>
            <p className="text-stone-600 mt-2 text-sm">{currentUser.email}</p>

            <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
              You are authenticated with the FastAPI backend.
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/collection"
                className="w-full bg-amber-700 text-white font-semibold py-3 rounded-lg hover:bg-amber-600 transition"
              >
                Browse Table Collection
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full border border-stone-300 text-stone-800 font-semibold py-3 rounded-lg hover:bg-stone-100 transition cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-stone-900 text-center mt-2">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>

            <p className="text-stone-500 text-center mt-2 text-sm">
              {mode === "login"
                ? "Sign in with your Sofa Store account."
                : "Register a customer account saved in the backend."}
            </p>

            {/* Mode Switch */}
            <div className="grid grid-cols-2 gap-2 mt-6 p-1 bg-stone-100 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setErrorMessage("");
                }}
                className={`py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  mode === "login"
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setErrorMessage("");
                }}
                className={`py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  mode === "register"
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                Register
              </button>
            </div>

            {errorMessage && (
              <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {mode === "register" && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              )}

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
                  minLength={mode === "register" ? 6 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === "register"
                      ? "At least 6 characters"
                      : "Enter your password"
                  }
                  className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-700 text-white font-semibold py-3 rounded-lg hover:bg-amber-600 transition cursor-pointer disabled:opacity-60"
              >
                {loading
                  ? "Please wait..."
                  : mode === "login"
                  ? "Login"
                  : "Create Account"}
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
          </>
        )}
      </div>
    </main>
  );
}
