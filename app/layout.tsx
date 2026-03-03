import type { Metadata } from "next";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Geist, Geist_Mono, IBM_Plex_Serif, Mona_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const ibmPlexSerif = IBM_Plex_Serif({
  variable:"--font-ibm-plex-serif",
  subsets:['latin'],
  weight:['400','500','600','700'],
  display:'swap'
})

const monaSans = Mona_Sans({
  variable:"--font-mona-sans",
  subsets:['latin'],
  display:'swap'
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bookified",
  description: "Transform your books into interactive AI conversations. Upload PDFs and chat with your books using voiice.",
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
          className={`${geistSans.variable} ${ibmPlexSerif.variable} ${monaSans.variable} ${geistMono.variable} antialiased`}
        >
          <Navbar />

          {/* basic auth UI – freely move into Navbar if preferred
          <header className="mt-16 p-4 flex gap-4 justify-end">
            <SignedOut>
              <SignInButton />
              <SignUpButton />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </header> */}

          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
