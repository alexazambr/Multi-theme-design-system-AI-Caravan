import type { Metadata } from "next";
import { Inter, DM_Sans, Sora } from "next/font/google";
import "./globals.css";
import { BrandProvider } from "../src/lib/brand-provider";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Multi Brand Design System",
  description: "Assignment 1 - Design System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-brand="core"
      className={`${inter.variable} ${dmSans.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BrandProvider>
          {children}
        </BrandProvider>
      </body>
    </html>
  );
}