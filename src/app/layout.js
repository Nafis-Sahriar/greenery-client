import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";


const outfit = Outfit({
  subsets: ["latin"],
})

export const metadata = {
  title: "Greenery Institute",
  description: "Bangladesh's first Science and Technology Institute dedicated to Solar PV and EV Charging Technology, powered by Greenery Energy Solution.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={` ${outfit.className} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar></Navbar>
        {children}
        <Footer></Footer>
        </body>
    </html>
  );
}
