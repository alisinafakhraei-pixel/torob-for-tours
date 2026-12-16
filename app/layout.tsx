import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ترب تور، مقایسه تورهای آخر هفته",
  description: "Prototype: compare weekend tours and the agencies that run them. Sample data.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Vazirmatn:wght@400;500;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
