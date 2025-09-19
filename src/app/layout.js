import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// import { Alumni_Sans_SC } from "next/font/google";


// import Header from "./Header/page";
// import Footer from "./Footer/page";
import Navbar from "../componenets/Navbar";
import Footer from "@/componenets/Footer";
import Header from "@/componenets/Header";


export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body>
      {/* <Header/> */}
      <Header/>
      <Navbar/>
       {children}
      {/* <Footer/> */}
      <Footer/>
      </body>
    </html>
  );
}
