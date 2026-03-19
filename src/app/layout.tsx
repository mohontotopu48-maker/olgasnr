import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "S New Roof Inc - Santa Ana's Trusted Roofing Experts",
  description: "Complete residential and commercial roofing services in Santa Ana, CA. Free estimates, 24/7 emergency service, 25+ years experience.",
  keywords: ["roofing", "Santa Ana", "roof repair", "roof installation", "skylight", "S New Roof"],
  authors: [{ name: "S New Roof Inc" }],
  icons: {
    icon: "https://i.ibb.co/0RZwPVxK/Untitled-design-5.png",
  },
  openGraph: {
    title: "S New Roof Inc - Santa Ana's Trusted Roofing Experts",
    description: "Complete residential and commercial roofing services. Free estimates, 24/7 emergency service.",
    url: "https://snewroof.com",
    siteName: "S New Roof Inc",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "S New Roof Inc - Santa Ana's Trusted Roofing Experts",
    description: "Complete residential and commercial roofing services",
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
        <script
          src="https://link.msgsndr.com/js/external-tracking.js"
          data-tracking-id="tk_f0a09374a6094ab9a4c1345ca43b3c48"
          async
        />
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
