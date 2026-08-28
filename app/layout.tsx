import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "کارافیکس | KaraFix - مرکز تخصصی جراحی و تعمیرات بردهای الکترونیکی موبایل",
  description: "مرکز تخصصی عیب‌یابی و تعمیرات فوق‌تخصصی بردهای الکترونیکی موبایل با سیستم رهگیری زنده پستی و تحویل اکسپرس",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className="dark"
    >
      <body className="min-h-screen bg-black text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
