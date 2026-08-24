"use client";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { LogOut } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  return (
    <header className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="text-lg font-bold">
          Knots<span className="text-accent">AI</span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400">{session?.user?.name}</span>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg hover:bg-panel"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </header>
  );
}
