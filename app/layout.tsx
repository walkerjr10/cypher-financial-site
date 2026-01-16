import "react-slidedown/lib/slidedown.css";
import "../styles/index.sass";
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import cn from "classnames";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "900"],
    variable: "--font-poppins",
});

export const metadata: Metadata = {
    title: "Cypher Financial - AI Multi-Agente para Trading",
    description: "Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real. 26 agentes especializados, 94% de precisão, 7 Hives paralelos.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR">
            <head>
                <title>Cypher Financial - Inteligência Artificial Multi-Agente</title>
                <meta
                    name="description"
                    content="Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real. 26 agentes especializados, 94% de precisão, 7 Hives paralelos."
                />
                <meta
                    property="og:url"
                    content="https://cypherfinancial.ai/"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:title"
                    content="Cypher Financial - AI Multi-Agente para Trading"
                />
                <meta
                    property="og:description"
                    content="Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real. Sistema com 26 agentes especializados e arquitetura de 7 Hives."
                />
                <meta
                    property="og:image"
                    content="/images/cypherbranding/Logo horizontal - Color.png"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta
                    property="twitter:url"
                    content="https://cypherfinancial.ai/"
                />
                <meta
                    name="twitter:title"
                    content="Cypher Financial - AI Multi-Agente para Trading"
                />
                <meta
                    name="twitter:description"
                    content="Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real."
                />
                <meta
                    name="twitter:image"
                    content="/images/cypherbranding/Logo horizontal - Color.png"
                />
                <link rel="icon" href="/images/cypherbranding/Favicon.png" />
            </head>
            <body className={cn(inter.variable, poppins.variable)}>
                {children}
            </body>
        </html>
    );
}
