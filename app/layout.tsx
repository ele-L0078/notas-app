import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { RegistroSw } from "@/components/RegistroSw";
import { NavUsuario } from "@/components/NavUsuario";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notas App",
  description: "App de notas creada con Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="mx-auto w-full max-w-5xl">
          <nav className="flex flex-wrap items-center justify-between gap-4 border-b px-4 py-4 md:px-8">
            <div className="flex gap-4">
              <Link href="/">Inicio</Link>
              <Link href="/about">Acerca de</Link>
              <Link href="/notas">Notas</Link>
            </div>

            <Suspense fallback={<div className="h-7 w-24" />}>
              <NavUsuario />
            </Suspense>
          </nav>
          <RegistroSw />
          {children}
        </div>
      </body>
    </html>
  );
}