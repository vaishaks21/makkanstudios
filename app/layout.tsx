import type { Metadata } from "next";
import "./globals.css";
import MotionEffects from "./MotionEffects";

export const metadata: Metadata = {
  title: "Makkan Studios — Stories With Claws",
  description: "Independent minds. Unforgettable stories. Makkan Studios creates ad films, movie posters, branding and marketing creatives in Thiruvananthapuram, Kerala.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}<MotionEffects /></body>
    </html>
  );
}
