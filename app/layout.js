import { Kumbh_Sans } from "next/font/google";
import "./globals.css";

const kumbhSans = Kumbh_Sans({
  variable: "--font-kumbh-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "eCommerce Product Page",
  description: "A beautiful product page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${kumbhSans.variable}  antialiased`}>{children}</body>
    </html>
  );
}
