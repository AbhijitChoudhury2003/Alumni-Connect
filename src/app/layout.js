import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import RootLayoutClient from "@/components/layouts/RootLayoutClient";
import NextAuthProvider from "@/components/providers/NextAuthProvider";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const poppins = Poppins({ subsets: ["latin"], weight: ['400', '500', '600', '700'], variable: '--font-poppins' });

export const metadata = {
  title: "Alumni Connect - Connecting Alumni. Creating Opportunities.",
  description: "Connect with mentors, discover exclusive career opportunities, and continue your lifelong learning journey within a prestigious, verified community.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${inter.className} h-full antialiased light`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body-md min-h-screen flex flex-col bg-background text-on-background">
        <NextAuthProvider>
          <RootLayoutClient>
            {children}
          </RootLayoutClient>
        </NextAuthProvider>
      </body>
    </html>
  );
}
