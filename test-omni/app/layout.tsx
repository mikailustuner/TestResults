import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Omnicod - AI-Powered Development Platform",
  description: "Build faster with AI-powered development tools. Automate your workflow, debug smarter, and deploy with confidence.",
  keywords: ["AI", "development", "coding", "automation", "developer tools", "SaaS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}