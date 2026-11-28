import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sg",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const title = "Muhammad Sinan";
const description = "Systems & Graphics Programmer | Backend Developer";

export const metadata: Metadata = {
  // Absolute base for the preview image URL. On Vercel this is detected
  // automatically; elsewhere set NEXT_PUBLIC_SITE_URL (e.g. https://yoursite.com).
  ...(process.env.NEXT_PUBLIC_SITE_URL && {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL),
  }),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} antialiased`}
        style={{
          fontFamily: "var(--font-sg), sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
