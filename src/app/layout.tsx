import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toast";
import {ClerkProvider} from "@clerk/nextjs"
import { TRPCReactProvider } from "@/trpc/client";


const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Echo | AI-Powered Voice Studio",
  description: "Speak your heart-out, let AI do the rest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
      options: {
        logoImageUrl: "/logo.svg",
      },
    }}
    >
      <TRPCReactProvider>
        <html lang="en">
          <body
            className={`${inter.variable} ${geistMono.variable} antialiased`}
          >
            {children}
            <Toaster/>
          </body>
        </html>
      </TRPCReactProvider>
    </ClerkProvider>
  );
}
