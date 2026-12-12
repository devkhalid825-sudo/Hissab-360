import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/rem/latin-400.css";
import "@fontsource/poppins/latin-700.css";
import "./globals.css";
import "./desktop.css";
import "./inventory-bento.css";
import "./integrations.css";

export const metadata = {
  title: "Hissab 360",
  description:
    "Manage sales, inventory, purchases, customers and reports with Hissab 360.",
  icons: { icon: "/assets/logo.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
