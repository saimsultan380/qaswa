import {
  Plus_Jakarta_Sans,
  Inter,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  preload: false,
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});
