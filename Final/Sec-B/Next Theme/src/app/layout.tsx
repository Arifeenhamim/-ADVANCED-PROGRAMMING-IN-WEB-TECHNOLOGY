
// import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import PublicLayout from "./PublicLayout/Layout";

export const metadata: Metadata = {
  title: "al-KALAM",
  description: "al-KALAM",
  icons: {
    icon: "/images/company_logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body >
        <PublicLayout>{children}</PublicLayout>
        <Toaster
          position="bottom-right"
          toastOptions={{
            className: "t-font-medium t-capitalize",
          }}
        />
      </body>
    </html>
  );
}
