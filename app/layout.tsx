import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Movie Match Game",
  description: "Swipe through popular movies and see a demo of match scoring",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
