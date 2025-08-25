"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "All Notes" },
    { href: "/?tag=work", label: "Work" },
    { href: "/?tag=personal", label: "Personal" },
    { href: "/?tag=ideas", label: "Ideas" },
  ];

  return (
    <aside className="sidebar w-64 hidden md:flex flex-col p-4">
      <nav className="flex flex-col gap-1">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href + l.label}
              href={l.href}
              className={`px-3 py-2 rounded-md text-sm ${active ? "bg-white border border-gray-200" : "hover:bg-white"}`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-6">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Tags</p>
        <div className="flex flex-wrap gap-2">
          <span className="badge">work</span>
          <span className="badge">personal</span>
          <span className="badge">ideas</span>
        </div>
      </div>
      <div className="mt-auto pt-4 text-xs text-gray-400">
        v1.0
      </div>
    </aside>
  );
}
