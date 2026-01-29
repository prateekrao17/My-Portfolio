import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prateek Rao - Product Manager Portfolio",
  description: "Product Manager specializing in AI-powered products, data analytics, and user experience. Explore my portfolio and case studies.",
  keywords: [
    "Product Manager",
    "AI Products",
    "Data Analytics",
    "Product Strategy",
    "UX Design",
  ],
  authors: [{ name: "Prateek Rao" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prateekrao.com",
    siteName: "Prateek Rao Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Plus+Jakarta+Sans:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Work+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💼</text></svg>"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
