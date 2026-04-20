import { Epilogue, Plus_Jakarta_Sans } from "next/font/google";
import { CartProvider } from "./components/cart-provider";
import "./globals.css";
import "./design.css";

const epilogue = Epilogue({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800", "900"]
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata = {
  title: "Nico Halal Pizzeria & Fried Chicken",
  description: "Editorial-style pizza and fried chicken website inspired by the provided Figma export."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${epilogue.variable} ${plusJakartaSans.variable}`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
