import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atmosfera — Consciousness-Aware Theming SDK",
  description: "Make your app feel alive. The world's first SDK that adapts your UI's colors, motion, and sound based on your user's emotional state.",
  keywords: ["theming", "SDK", "emotional UX", "consciousness", "design tokens", "CSS variables"],
  openGraph: {
    title: "Atmosfera — Your App, Alive.",
    description: "The world's first consciousness-aware theming SDK. One line of code. Infinite emotional depth.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
