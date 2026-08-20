import type { Metadata } from "next";
import "@/styles/globals.css"
import Header from "@/app/componentes/Header";
import Footer from "@/app/componentes/Footer";
export const metadata: Metadata = {
  title: "Latun",
  description: "Portal de Viagens",
  icons: {
    icon: "/icons/airplane.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <Header></Header>
        {children}
        <Footer></Footer>
      </body>
    </html>
  );
}
