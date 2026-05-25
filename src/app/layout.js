import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata = {
  title: "Easy Furnish | Premium Handcrafted Furniture",
  description: "Transform your living space with our curated collection of premium, handcrafted modern furniture. Enjoy No-Cost EMI, 10-Year Warranty, and Free Home Assembly.",
  keywords: "furniture, luxury sofa, living room, modern design, bedroom furniture, dining set, custom wood furniture, home decor",
  openGraph: {
    title: "Easy Furnish | Premium Handcrafted Furniture",
    description: "Curated collection of premium modern furniture with free home assembly and no-cost EMI.",
    url: "https://easy-furnish.com",
    siteName: "Easy Furnish",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
