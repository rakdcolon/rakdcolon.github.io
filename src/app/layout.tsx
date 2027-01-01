import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader/standard.css";
import "./globals.css";

const title = "Rohan Karamel | Software Engineer";
const description = "Software engineer at Capital One working on distributed data processing. Selected work in daily puzzles, GPU simulation and machine learning.";
export const metadata: Metadata = {
  metadataBase: new URL("https://rakdcolon.github.io"),
  title, description,
  alternates: { canonical: "/" },
  authors: [{ name: "Rohan Karamel" }],
  openGraph: {
    type: "website", title, description, url: "/",
    images: [{ url: "/mandelbrot.jpg", width: 1200, height: 630, alt: "A blue spiral in the Mandelbrot set" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/mandelbrot.jpg"] },
};

// Apply a saved override before first paint. With storage disabled CSS still
// follows the device preference, and the toggle works for this page view.
const themeInit = `try {
  const preference = localStorage.getItem('theme');
  if (preference === 'dark' || preference === 'light') {
    document.documentElement.dataset.theme = preference;
  }
} catch {}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body id="top">{children}</body>
    </html>
  );
}
