import type { Metadata } from "next";
import "./globals.css";
import { Ubuntu } from 'next/font/google';

export const metadata: Metadata = {
  title: "Instalador RustDesk",
  description: "Website do Instalador RustDesk (Virtual Informática)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className={`${ubuntu.variable}`}>
      <body>{children}</body>
    </html>
  );
}

const ubuntu = Ubuntu({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-ubuntu',
});
