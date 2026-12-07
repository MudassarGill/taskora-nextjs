import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SplashLoader from "@/components/SplashLoader";

export const metadata = {
  title: "Sofa Store | Handcrafted Sofas & Living Room Tables",
  description:
    "Discover comfortable handcrafted sofas, bespoke upholstery, and stylish living room tables at Sofa Store.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-stone-50 text-stone-900 antialiased">
        <SplashLoader />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
