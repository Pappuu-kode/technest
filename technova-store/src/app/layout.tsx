import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "TECHNOVA — Premium Gaming Gear",
  description:
    "Premium futuristic electronics and consumer technology store. Headsets, controllers, mice and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0d1a34",
              color: "#eaf1fb",
              border: "1px solid rgba(77, 163, 255, 0.25)",
            },
          }}
        />
      </body>
    </html>
  );
}
