import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Saivira LLC — IT Staffing & Technology Solutions",
  description:
    "Saivira LLC delivers expert IT staffing, software development, and data engineering services in Grand Rapids, MI. Java, Python, cloud, and more.",
  keywords: "IT staffing, software development, Java, Python, data engineering, Grand Rapids, consulting",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
