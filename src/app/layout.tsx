import type { Metadata } from "next";
import { Jersey_10, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

const jersey10 = Jersey_10({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-jersey-10",
});

export const metadata: Metadata = {
  title:
    "BookMyZone by The Velnix — Complete SaaS for Game Zones, Gaming Cafes & Sports Venues",
  description:
    "Created by The Velnix, BookMyZone is a cloud SaaS platform for game zones, gaming cafes, pool halls, and box cricket turfs—unifying walk-in management, online booking, customer management, revenue analytics, maintenance, and loyalty programs.",
  icons: {
    icon: [{ url: "/favicon.png?v=4", type: "image/png" }],
    apple: "/favicon.png?v=4",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jersey10.variable}`}
    >
      <body className="font-sans bg-white text-[#0f172a] antialiased overflow-x-clip">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
