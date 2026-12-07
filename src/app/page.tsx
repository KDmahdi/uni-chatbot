import { Suspense } from "react";
import type { Metadata } from "next";
import ChatClient from "@/components/ChatClient";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <ChatClient />
    </Suspense>
  );
}