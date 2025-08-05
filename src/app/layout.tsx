import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/app/components/ui/toaster";
import SchemaMarkup from "@/app/components/schema-markup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "German & Canada Student Visa Consultants | Ravana Migration (Sri Lanka & Tamil Nadu)",
  description: "Expert guidance for German & Canadian student visas. 99% success rate. Offices in Colombo & Tamil Nadu. Free assessment!",
  keywords: ["German student visa", "Canada student visa", "study in Germany", "study in Canada", "visa consultants Sri Lanka", "education loan", "Ravana Migration", "study abroad consultants", "German visa", "Canada visa"],
  authors: [{ name: "Ravana Migration Team" }],
  creator: "Ravana Migration",
  publisher: "Ravana Migration",
  robots: "index, follow",
  openGraph: {
    title: "German & Canada Student Visa Consultants | Ravana Migration",
    description: "Expert guidance for German & Canadian student visas. 99% success rate. Offices in Colombo & Tamil Nadu.",
    url: "https://ravanamigration.com",
    siteName: "Ravana Migration",
    type: "website",
    locale: "en_LK",
  },
  twitter: {
    card: "summary_large_image",
    title: "German & Canada Student Visa Consultants | Ravana Migration",
    description: "Expert guidance for German & Canadian student visas. 99% success rate.",
  },
  alternates: {
    canonical: "https://ravanamigration.com",
  },
  other: {
    "twitter:image": "https://ravanamigration.com/og-image.jpg",
    "og:image": "https://ravanamigration.com/og-image.jpg",
    "og:image:width": "1200",
    "og:image:height": "630",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <SchemaMarkup />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
