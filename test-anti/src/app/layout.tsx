import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Omnicod | The Future of SaaS Analytics",
  description: "Omnicod empowers your team with cutting-edge analytics, beautiful dashboards, and seamless integrations. Build faster and scale effortlessly.",
  keywords: ["SaaS", "Analytics", "Dashboard", "Omnicod", "Productivity"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${inter.variable}`}>{children}</body>
    </html>
  );
}
