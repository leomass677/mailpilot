import localFont from "next/font/local";
import Header from "@/components/header";
import { Footer } from "@/components/blocks";
import "./globals.css";

const sans = localFont({
  src: "../node_modules/@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2",
  variable: "--font-public-sans",
  weight: "100 900",
  display: "swap",
});
const serif = localFont({
  src: "../node_modules/@fontsource-variable/lora/files/lora-latin-wght-normal.woff2",
  variable: "--font-lora",
  weight: "400 700",
  display: "swap",
});

export const metadata = {
  title: {
    default: "MailPilot: Your inbox. Under control.",
    template: "%s | MailPilot",
  },
  description:
    "A frontend demo of AI-assisted business email management with human approval.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
