import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/ui/Header";
import { MenuOverlay } from "@/components/ui/MenuOverlay";

export const metadata: Metadata = {
  title: "Museum of art Addis Ababa",
  description: "EYETA — a museum of art in Addis Ababa. Walk through the collection, explore artists and book a tour.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <MenuOverlay />
        {children}
      </body>
    </html>
  );
}