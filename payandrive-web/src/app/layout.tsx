import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PayanDrive | Premium Mobility Solutions",
  description:
    "Rent premium vehicles in minutes with seamless online booking, curated fleet access, and concierge-level support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
