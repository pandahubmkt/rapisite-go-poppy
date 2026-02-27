import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Go Poppy | Onde a Imaginação Ganha Vida",
  description: "Totem interativo exclusivo para entretenimento infantil. Transforme voz em desenhos personalizados para colorir.",
  openGraph: {
    title: "Go Poppy | Experiências Criativas",
    description: "Totem Bobbie Goods interativo para eventos e marcas.",
    type: "website",
    url: "https://gopoppy.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body>
        {children}
        <a href="https://wa.me/5515998050051?text=Olá Go Poppy, gostaria de agendar um totem para meu evento!" 
           className="whatsapp-float" 
           target="_blank" 
           rel="noopener noreferrer"
           aria-label="Falar no WhatsApp">
          <i className="fab fa-whatsapp"></i>
        </a>
      </body>
    </html>
  );
}
