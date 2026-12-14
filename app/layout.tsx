
import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Joshua Story | Voice Actor",
  description:
    "Joshua Story — voice actor for animation, audiobooks, commercials, and video games.",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
       
      </head>
      <body>{children}</body>
    </html>
  );
}
