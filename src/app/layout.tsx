import type { Metadata } from "next";
import "./globals.css";
import AmbientGlow from "@/components/AmbientGlow";

export const metadata: Metadata = {
  title: "Adarsh A S | CS Engineering Student",
  description: "Portfolio of Adarsh A S, a Computer Science Engineering student specializing in high-performance digital systems and interactive web UI.",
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="relative bg-background overflow-x-hidden antialiased">
        <AmbientGlow />
        {children}
      </body>
    </html>
  );
}
