"use client";
import { SessionProvider } from "next-auth/react";

export async function generateMetadata() {
  return {};
}

export default function AuthSessionProvider({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
