import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Colombo la famiglia ≫ Die Experten für gepflegtes Wohnen in Zürich und Luzern",
  description: "Tauche ein in die Welt des stilvollen Wohnens und zeitlosen Designs. Lassen Sie sich von uns verführen.",
  icons: {
    icon: [
      { url: "/seo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/seo/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/seo/apple-touch-icon.png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
