import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TodaProvider } from "@/context/TodaContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GrabToda — Local Tricycle Ride-Hailing",
  description:
    "Exclusive TODA tricycle booking platform with Body Number verification, Solo vs. Shared fares, and local landmark pinning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TodaProvider>{children}</TodaProvider>
      </body>
    </html>
  );
}
