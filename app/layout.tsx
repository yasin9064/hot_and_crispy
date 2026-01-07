import type { Metadata } from "next";
import "./globals.css";
import ClientScripts from "./components/ClientScripts";

export const metadata: Metadata = {
  title: "Hot & Crispy Restaurant | Best Halal Food in Ghoramara, Bihar | Open Late",
  description: "Hot & Crispy Restaurant offers delicious halal food, crispy fried chicken, and authentic Indian cuisine in Ghoramara, Bihar. Family-friendly dining, late-night food available. Open daily until 11:00 PM. Dine-in, takeaway & delivery available.",
  keywords: "Hot & Crispy Restaurant, halal food Ghoramara, restaurant Bihar, crispy fried chicken, late night food, family restaurant, kids menu, Indian cuisine, biryani, kebabs, dine-in, takeaway, delivery Ghoramara",
  authors: [{ name: "Hot & Crispy Restaurant" }],
  openGraph: {
    title: "Hot & Crispy Restaurant",
    description: "Best halal restaurant in Ghoramara. Family-friendly dining with late-night food. Open until 11:00 PM daily.",
    type: "website",
    locale: "en_IN",
    siteName: "Hot & Crispy Restaurant",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hot & Crispy Restaurant",
    description: "Delicious halal food in Ghoramara, Bihar. Open until 11:00 PM!",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#D32F2F" />
      </head>
      <body>
        {children}
        <ClientScripts />
      </body>
    </html>
  );
}
