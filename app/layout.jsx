import "./globals.css";

export const metadata = {
  title: "Outwren® — Social Growth & Performance Creative",
  description: "Outwren is an AI-powered social growth and advertising partner helping ambitious brands turn attention into action through strategy, creative production and performance campaigns.",
  metadataBase: new URL("https://outwren.com"),
  openGraph: {
    title: "Outwren® — Make attention mean something.",
    description: "Social growth, performance advertising and creative production for ambitious brands.",
    type: "website",
    siteName: "Outwren",
  },
  twitter: {
    card: "summary_large_image",
    title: "Outwren® — Make attention mean something.",
    description: "Social growth, performance advertising and creative production for ambitious brands.",
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
