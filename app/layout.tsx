import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Huurbaken — Verkoop uw verhuurde woning",
  description: "Huurbaken koopt verhuurde woningen en gebouwen rechtstreeks van eigenaren. Discreet, duidelijk en zonder onnodige stappen.",
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL("https://huurbaken.example")
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="nl"><body>{children}</body></html>;
}