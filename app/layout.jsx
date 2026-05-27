import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "FreshCart – Shop Smart",
  description: "Find great products at great prices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
