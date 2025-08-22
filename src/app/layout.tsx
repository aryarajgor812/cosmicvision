import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import { AnimationProvider } from "@/context/AnimationContext";

export const metadata: Metadata = {
  title: "PhotoNest Studio | Indian Wedding Photography",
  description:
    "Capturing the beauty and emotion of Indian weddings with a colorful and aesthetic style. PhotoNest Studio is a premier Indian wedding photography studio.",
  keywords:
    "indian wedding photography, wedding photographer, indian wedding photographer, colorful wedding photography, aesthetic wedding photography",
  authors: [{ name: "PhotoNest Studio" }],
  creator: "PhotoNest Studio",
  publisher: "PhotoNest Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body suppressHydrationWarning className="antialiased">
        <AnimationProvider>
          <ClientBody>{children}</ClientBody>
        </AnimationProvider>
      </body>
    </html>
  );
}
