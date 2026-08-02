"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Navigation() {
  const { data: session, status } = useSession();

  if (status === "authenticated" && session) {
    return (
      <nav className="flex items-center gap-4 text-sm font-medium">
        <span className="text-gray-700">Hello, {session.user?.name || "User"}</span>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="text-red-500 hover:text-red-600 transition-colors"
        >
          Logout
        </button>
      </nav>
    );
  }

  return (
    <nav className="flex items-center gap-4 text-sm font-medium">
      <Link href="/login" className="hover:text-primary transition-colors">
        Login
      </Link>
      <Link
        href="/register"
        className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
      >
        Register
      </Link>
    </nav>
  );
}
