import localFont from "next/font/local";
import clsx from "clsx";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import "./globals.css";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  display: "swap",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={clsx(vazirmatn.variable, "h-full antialiased")}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
