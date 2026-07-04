import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const archivoBlack = localFont({
  src: "./fonts/archivo-black-latin-400.woff2",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

const poppins = localFont({
  src: [
    {
      path: "./fonts/poppins-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/poppins-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/poppins-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/poppins-latin-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
});

const permanentMarker = localFont({
  src: "./fonts/permanent-marker-latin-400.woff2",
  variable: "--font-script",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hooked by AJ | Imagine. Create. Play.",
  description:
    "Unique 3D printed toys & fidgets made for collectors, built for everyone. Stay hooked for the launch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${poppins.variable} ${permanentMarker.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-body">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
