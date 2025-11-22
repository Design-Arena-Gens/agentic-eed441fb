import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "US Macro Data Catalog - FX Trading Research",
  description: "High-frequency macro data sources for professional FX/indices/gold traders",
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
