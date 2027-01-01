import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import '@fontsource-variable/archivo/wdth.css';
// The chatbot is hidden until its API key is ready. To show it, restore this line and <Chatbot /> below.
// import Chatbot from '@/components/common/Chatbot';
import Script from 'next/script';
import { siteDescription, siteTitle, siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Steffin Thomas',
    title: siteTitle,
    description: siteDescription,
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
       <head>
        {/* Google tag (gtag.js) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-8WGT855Z09"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8WGT855Z09');
          `}
        </Script>
       </head>
       <body
        className="font-body antialiased"
      >
        {children}
        {/* <Chatbot /> */}
        <Toaster />
      </body>
    </html>
  );
}
