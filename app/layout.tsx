import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/NavBar";

export const metadata: Metadata = {
  title: 'SolXGen Media | High-Intent Solar Leads for Cape Town Installers',
  description: 'Specialized lead generation for solar installation companies. We provide verified, high-spending residential leads in Constantia, Durbanville, and the Winelands.',
  openGraph: {
    title: 'SolXGen Media - Powering Solar Growth',
    description: 'Stop chasing cold leads. Get pre-qualified solar inquiries today.',
    images: ['/og-image.jpg'], // Create a branded image for WhatsApp/LinkedIn shares
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-background antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
