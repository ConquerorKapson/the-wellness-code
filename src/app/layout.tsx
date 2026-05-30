import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Wellness Code",
  description: "Your complete wellness protocol — meal plans, rituals, and daily practices for optimal health.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
