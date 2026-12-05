import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "MAJID STORE — Premium Digital Store",
  description: "Akun Free Fire dan produk digital terpercaya.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="id"><body>{children}</body></html>;
}