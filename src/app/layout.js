import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: "BlueStore — Product Showcase",
  description: "Product showcase website built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <div className="app-shell">
            <Navbar />
            <main className="main-content">{children}</main>
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}