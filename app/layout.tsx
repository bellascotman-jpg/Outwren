import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Outwren® — Creative Direction & Digital Growth",
  description:
    "Outwren is an independent creative and digital growth studio helping ambitious businesses turn attention into meaningful action.",
  metadataBase: new URL("https://outwren.com"),
  openGraph: {
    title: "Outwren® — Make your next move matter.",
    description:
      "Creative direction, digital experiences and growth systems for ambitious businesses.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
