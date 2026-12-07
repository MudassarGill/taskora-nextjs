"use client";

import { useState } from "react";
import { API_URL, submitInquiry } from "@/lib/api";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Table Collection Inquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [savedInquiry, setSavedInquiry] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    setErrorMessage("");
    setSavedInquiry(null);

    try {
      const result = await submitInquiry({
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
      });
      setSavedInquiry(result);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setErrorMessage(
        err.message === "Failed to fetch"
          ? `Could not connect to FastAPI backend at ${API_URL}. Make sure uvicorn is running.`
          : err.message
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-10">
        {/* Showroom Details */}
        <div className="md:col-span-2 bg-stone-900 text-white p-8 rounded-2xl flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              Get in Touch
            </span>
            <h1 className="text-3xl font-bold mt-2">Visit Sofa Store</h1>
            <p className="text-stone-300 mt-4 leading-7">
              Have a question about our sofas, table sizes, or wood finishes?
              Send us a message or stop by the showroom.
            </p>
          </div>

          <div className="mt-8 space-y-4 text-sm text-stone-300 border-t border-stone-800 pt-6">
            <div>
              <p className="text-stone-400">Address</p>
              <p className="font-medium text-white">
                124 Oakwood Avenue, Design District
              </p>
            </div>
            <div>
              <p className="text-stone-400">Email</p>
              <p className="font-medium text-amber-400">hello@sofastore.com</p>
            </div>
            <div>
              <p className="text-stone-400">Phone</p>
              <p className="font-medium text-white">+1 (555) 234-5678</p>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="md:col-span-3 bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
          <h2 className="text-2xl font-bold text-stone-900">
            Send Us a Message
          </h2>
          <p className="text-stone-600 mt-2 text-sm">
            Messages are saved directly via FastAPI into the store data file.
          </p>

          {savedInquiry && (
            <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
              Thank you, <strong>{savedInquiry.name}</strong>! Your inquiry (#
              {savedInquiry.id}) has been saved to the backend.
            </div>
          )}

          {errorMessage && (
            <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-stone-700 mb-2"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-stone-700 mb-2"
              >
                Email Address
              </label>
              <input
                id="contact-email"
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
                htmlFor="contact-topic"
                className="block text-sm font-medium text-stone-700 mb-2"
              >
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
              >
                <option>Table Collection Inquiry</option>
                <option>Custom Sofa Order</option>
                <option>Reupholstery Service</option>
                <option>Showroom Appointment</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-stone-700 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows="4"
                required
                minLength={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your sofa or table needs"
                className="w-full border border-stone-300 rounded-lg p-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-amber-700 text-white font-semibold py-3 rounded-lg hover:bg-amber-600 transition cursor-pointer disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
