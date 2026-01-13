import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CanvasBackground from "@/components/CanvasBackground";

import ScrollObserver from "@/components/ScrollObserver";

const outfit = Outfit({
    subsets: ["latin"],
    weight: ["300", "400", "500", "700", "800"],
    variable: '--font-heading',
});

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: '--font-body',
});

export const metadata: Metadata = {
    title: "Portfolio | Future Tech",
    description: "Full Stack Developer Portfolio",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
            </head>
            <body className={`${outfit.variable} ${spaceGrotesk.variable} font-sans`}>
                <ScrollObserver />
                <CanvasBackground />
                {children}
            </body>
        </html>
    );
}
