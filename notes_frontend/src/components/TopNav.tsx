"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/lib/api";
import { useEffect, useState } from "react";

type Props = {
  onNewNote?: () => void;
  onSearch?: (q: string) => void;
};

export default function TopNav({ onNewNote, onSearch }: Props) {
  const pathname = usePathname();
  const [email, setEmail] = useState<string | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    setEmail(localStorage.getItem("auth_email"));
  }, [pathname]);

  return (
    <div className="topbar w-full h-14 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <div className="h-7 w-7 rounded-md" style={{ background: "var(--color-secondary)" }} />
        <Link href="/" className="text-sm font-semibold">Notes</Link>
        <span className="text-xs text-gray-500">Personal</span>
      </div>
      <div className="flex items-center gap-2 w-full max-w-xl mx-4">
        <input
          className="input"
          placeholder="Search notes..."
          value={q}
          onChange={(e) => {
            const v = e.target.value;
            setQ(v);
            onSearch?.(v);
          }}
        />
        <button
          className="btn btn-primary"
          onClick={() => onNewNote?.()}
          aria-label="New Note"
          title="New Note"
        >
          + New
        </button>
      </div>
      <div className="flex items-center gap-3">
        {email ? (
          <>
            <span className="text-xs text-gray-600">{email}</span>
            <button
              className="btn btn-outline"
              onClick={() => {
                logout();
                window.location.href = "/auth";
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link href="/auth" className="btn btn-outline">Login</Link>
        )}
      </div>
    </div>
  );
}
