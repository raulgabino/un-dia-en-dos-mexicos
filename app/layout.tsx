import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Un Día en Dos Méxicos",
  description:
    "Una experiencia interactiva que revela la desigualdad oculta en México, basada en datos del libro 'No Es Normal' de Viri Ríos.",
  openGraph: {
    title: "Un Día en Dos Méxicos",
    description:
      "Scrollytelling interactivo sobre la desigualdad en México.",
    type: "website",
    locale: "es_MX",
  },
  twitter: {
    card: "summary_large_image",
    title: "Un Día en Dos Méxicos",
    description:
      "Scrollytelling interactivo sobre la desigualdad en México.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
