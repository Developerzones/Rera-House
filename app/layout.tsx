import "./globals.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Rera House — Buy, Sell & Rent Verified Properties",
  description: "Rera House is a secure, trusted real estate platform for owners, buyers and renters.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={font.className}>{children}</body></html>);
}
