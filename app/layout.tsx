import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/layout/header";
import { Toaster } from "@/components/ui/sonner";
import Footer from "@/components/layout/footer";
import Background from "@/components/landing/background";
import { QueryProvider } from "@/components/providers/query-providers";

const outfitfont = Outfit({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Devs Net",
  description: "Connect the devs Around the world !",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${outfitfont.className} antialiased`}>
          <QueryProvider>
            <Background />
            <Header />
            {children}
            <Footer />
          </QueryProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
