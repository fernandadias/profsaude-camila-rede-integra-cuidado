import type { Metadata, Viewport } from "next";
import { Kode_Mono, Nova_Mono, Nova_Square } from "next/font/google";
import "./globals.css";

// fontes da logo (Nova Square no nome, Nova Mono no "REDE") e da assinatura do rodapé
const novaSquare = Nova_Square({ variable: "--font-nova-square", subsets: ["latin"], weight: "400" });
const novaMono = Nova_Mono({ variable: "--font-nova-mono", subsets: ["latin"], weight: "400" });
const kodeMono = Kode_Mono({ variable: "--font-kode-mono", subsets: ["latin"], weight: ["400", "600"] });

export const metadata: Metadata = {
  title: "Rede Integra Cuidado · proteção de crianças e adolescentes em rede",
  description:
    "Plataforma intersetorial em que escola, saúde, assistência social, Conselho Tutelar e Guarda registram e acompanham o mesmo caso, e nenhum sinal se perde.",
  // prévia: fora dos buscadores até a versão final (falta o e-mail de contato e dois vídeos)
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#050f17",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${novaSquare.variable} ${novaMono.variable} ${kodeMono.variable}`}>
      <head>
        <link rel="preload" href="/fonts/inter-400-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-500-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
