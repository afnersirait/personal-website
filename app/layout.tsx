import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Analytics } from "@vercel/analytics/react";
import { BotIdClient } from "botid/client";
import { CONTACT_API_PATH } from "@/lib/contact";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
});

const themeStorageKey = "personal-website-theme";

// Sets the saved theme before first paint, so the page never flashes the wrong one.
const themeScript = `try{var t=localStorage.getItem("${themeStorageKey}");if(t==="light")document.documentElement.classList.replace("dark","light")}catch(e){}`;

export const metadata: Metadata = {
  title: "Afner Sirait - Portfolio & Resume",
  description: "Personal portfolio and resume website showcasing my work, skills, and experience.",
  keywords: ["portfolio", "resume", "cv", "developer", "designer", "data analyst", "devops"],
  authors: [{ name: "Afner Sirait" }],
  openGraph: {
    title: "Afner Sirait - Portfolio & Resume",
    description: "Personal portfolio and resume website",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${barlow.variable} ${barlowCondensed.variable}`}
      suppressHydrationWarning
    >
      <head>
        <BotIdClient protect={[{ path: CONTACT_API_PATH, method: "POST" }]} />
      </head>
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeProvider defaultTheme="dark" storageKey={themeStorageKey}>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
