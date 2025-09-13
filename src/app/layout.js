// src/app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Toaster from "@/components/ui/toaster"; // ✅ استيراد صحيح (مكوّن عميل)
import { ThemeProvider } from 'next-themes';

export const metadata = {
  title: "Meet - جدولة الاجتماعات بسهولة",
  description: "منصة سهلة لإنشاء ومشاركة روابط الاجتماعات",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const RootLayout=({ children })=> {
  return (
    <html lang="ar">
      <body className={`${geistSans.variable}
       ${geistMono.variable} antialiased`}>
        
          {children}
          <Toaster />
        
      </body>
    </html>
  );
}
export default RootLayout