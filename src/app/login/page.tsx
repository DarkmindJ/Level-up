"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(true);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("Please wait...");

    const { error } = isSignup
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setMessage(error ? error.message : "Success! Check your email if needed.");
  }

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white">
      <div className="w-full max-w-md rounded-2xl border border-purple-500/40 bg-slate-900 p-8 shadow-2xl">
        <h1 className="text-4xl font-bold text-center text-purple-400">
          LEVEL UP
        </h1>
        <p className="text-center text-slate-400 mt-2">
          Be the Strongest Version of Yourself
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-6">
          {isSignup ? "Create Your Account" : "Welcome Back"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg bg-slate-800 p-3 outline-none"
          />

          <input
            type="password"
            placeholder="Password (at least 6 characters)"
            minLength={6}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg bg-slate-800 p-3 outline-none"
          />

          <button className="w-full rounded-lg bg-purple-600 p-3 font-bold hover:bg-purple-500">
            {isSignup ? "SIGN UP" : "LOG IN"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          {isSignup ? "Already have an account?" : "New to Level Up?"}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="ml-2 text-purple-400"
          >
            {isSignup ? "Log in" : "Sign up"}
          </button>
        </p>

        {message && (
          <p className="mt-4 text-center text-sm text-purple-300">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}