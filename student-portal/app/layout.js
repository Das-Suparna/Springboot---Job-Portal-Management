import "./globals.css";
import Navbar from "./components/Navbar";
import { SessionProvider } from "next-auth/react";
import { Providers } from './Providers';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
         <Providers>

         {children}
         </Providers>

       </body>
    </html>
  );
}
