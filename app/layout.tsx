import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEX — Your autonomous work agent",
  description: "Research, write and get work done with MEX."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}