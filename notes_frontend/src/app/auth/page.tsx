"use client";

import { useState } from "react";
import { login, register } from "@/lib/api";

type ApiLikeError = {
  message?: string;
};

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [busy, setBusy] = useState<boolean>(false);
  const [err, setErr] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(email, password);
      }
      window.location.href = "/";
    } catch (error) {
      const known = error as ApiLikeError;
      setErr(known?.message ?? "Authentication failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-[var(--sidebar-bg)]">
      <div className="card w-full max-w-md p-6">
        <h1 className="text-xl font-semibold mb-1">{mode === "login" ? "Welcome back" : "Create account"}</h1>
        <p className="text-sm text-gray-500 mb-4">
          {process.env.NEXT_PUBLIC_AUTH_ENABLED ? "Sign in with your credentials." : "Demo mode: any email/password will work."}
        </p>
        {err && <div className="mb-3 text-sm text-red-600">{err}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className="input"
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="input"
            type="password"
            required
            placeholder="Password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn btn-primary" disabled={busy}>
            {busy ? "Please wait..." : mode === "login" ? "Login" : "Register"}
          </button>
        </form>
        <div className="mt-4 text-sm text-center">
          {mode === "login" ? (
            <button className="text-sky-600 underline" onClick={() => setMode("register")}>
              Create an account
            </button>
          ) : (
            <button className="text-sky-600 underline" onClick={() => setMode("login")}>
              Already have an account? Sign in
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
