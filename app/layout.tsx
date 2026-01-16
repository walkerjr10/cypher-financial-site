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
    metadataBase: new URL("https://cypherfinancial.com.br"),
    openGraph: {
        title: "Cypher Financial - AI Multi-Agente para Trading",
        description: "Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real. Sistema com 26 agentes especializados e arquitetura de 7 Hives.",
        url: "https://cypherfinancial.com.br",
        siteName: "Cypher Financial",
        images: [
            {
                url: "/images/cypherbranding/logo-horizontal-color.png",
                width: 1200,
                height: 630,
                alt: "Cypher Financial Logo",
            },
        ],
        locale: "pt_BR",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Cypher Financial - AI Multi-Agente para Trading",
        description: "Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real.",
        images: ["/images/cypherbranding/logo-horizontal-color.png"],
    },
    icons: {
        icon: "/images/cypherbranding/Favicon.png",
        apple: "/images/cypherbranding/Favicon.png",
    },
};

const siteUrl = "https://cypherfinancial.com.br";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR">
            <head>
                {/* Favicon */}
                <link rel="icon" href="/images/cypherbranding/Favicon.png" />
                <link rel="apple-touch-icon" href="/images/cypherbranding/Favicon.png" />

                {/* Primary Meta Tags */}
                <meta name="title" content="Cypher Financial - AI Multi-Agente para Trading" />
                <meta
                    name="description"
                    content="Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real. 26 agentes especializados, 94% de precisão, 7 Hives paralelos."
                />
                <meta name="theme-color" content="#1e40af" />

                {/* Open Graph / Facebook / WhatsApp / LinkedIn */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content={siteUrl} />
                <meta property="og:site_name" content="Cypher Financial" />
                <meta property="og:title" content="Cypher Financial - AI Multi-Agente para Trading" />
                <meta
                    property="og:description"
                    content="Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real. Sistema com 26 agentes especializados e arquitetura de 7 Hives."
                />
                <meta property="og:image" content={`${siteUrl}/images/cypherbranding/logo-horizontal-color.png`} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content="Cypher Financial Logo" />
                <meta property="og:locale" content="pt_BR" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:url" content={siteUrl} />
                <meta name="twitter:title" content="Cypher Financial - AI Multi-Agente para Trading" />
                <meta
                    name="twitter:description"
                    content="Inteligência Artificial Multi-Agente para decisões financeiras precisas e em tempo real."
                />
                <meta name="twitter:image" content={`${siteUrl}/images/cypherbranding/logo-horizontal-color.png`} />
            </head>
            <body className={cn(inter.variable, poppins.variable)}>
                {children}
            </body>
        </html>
    );
}
