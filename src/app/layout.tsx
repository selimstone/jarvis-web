import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "J.A.R.V.I.S. | Personal AI Assistant",
  description:
    "Meet JARVIS — Your personal AI desktop assistant. Voice intelligence, artificial intelligence and desktop automation.",
  keywords: [
    "JARVIS",
    "AI Assistant",
    "Personal AI",
    "Python",
    "Desktop Assistant",
    "Artificial Intelligence",
  ],
  authors: [{ name: "Selim Aktaş" }],
  openGraph: {
    title: "J.A.R.V.I.S. | Personal AI Assistant",
    description:
      "Your personal intelligence. Discover the JARVIS desktop AI system.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}