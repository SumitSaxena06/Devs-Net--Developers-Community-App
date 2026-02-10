import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ClerkProvider, SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Background from "@/components/landing/background";


const outfitfont = Outfit({
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Devs Net",
  description: "Connect the devs Around the world !",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={` ${outfitfont.className} antialiased`}
        > 
        <Background/>
        <Header/>
          {children}
          <Footer/>
      </body>
    </html>
    </ClerkProvider>
  );
}
