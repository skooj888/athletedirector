"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center">
          <span className="text-xl font-bold text-indigo-600 tracking-tight">
            AthleteDirector
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-white to-indigo-50 px-6 py-24 text-center">
        <span className="inline-block mb-4 rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-700">
          Now accepting early access signups
        </span>

        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 max-w-3xl leading-tight tracking-tight">
          The All-in-One Platform for High School Athletic Directors
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-500 max-w-2xl leading-relaxed">
          Manage registration, scheduling, communication, and compliance for
          every sport in one place.
        </p>

        {/* Waitlist Form */}
        <div className="mt-10 w-full max-w-md">
          {submitted ? (
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-6 py-5">
              <p className="text-indigo-700 font-semibold text-lg">
                You&apos;re on the list!
              </p>
              <p className="mt-1 text-indigo-500 text-sm">
                We&apos;ll reach out as soon as early access opens.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-indigo-700 active:bg-indigo-800 transition-colors whitespace-nowrap"
              >
                Join the Waitlist
              </button>
            </form>
          )}
          <p className="mt-3 text-xs text-gray-400">
            No spam. Unsubscribe at any time.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} AthleteDirector. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}
