import { Playfair_Display, Great_Vibes, Lora } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  weight: "400",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata = {
  title: "Collins & Namitha - Wedding Invitation",
  description: "We invite you to share our beautiful day with us. RSVP here.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${greatVibes.variable} ${lora.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
