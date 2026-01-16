"use client";

import styles from "./Marquee.module.sass";

const marqueeItems = [
    "AI-Powered Analysis",
    "7 Hives Especializados",
    "94% de Precisão",
    "Validação Multi-Camada",
    "Metodologia CY",
    "Smart Money Tracking",
    "Processamento Paralelo",
    "24/7 Monitoramento",
    "99.9% Uptime",
    "26 Agentes IA",
];

type Props = {
    className?: string;
};

const Marquee = ({ className }: Props) => {
    return (
        <div className={`${styles.marquee} ${className || ""}`}>
            <div className={styles.track}>
                <div className={styles.content}>
                    {marqueeItems.map((item, index) => (
                        <span key={index} className={styles.item}>
                            {item}
                            <span className={styles.separator}>•</span>
                        </span>
                    ))}
                    {/* Duplicate for seamless loop */}
                    {marqueeItems.map((item, index) => (
                        <span key={`dup-${index}`} className={styles.item}>
                            {item}
                            <span className={styles.separator}>•</span>
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Marquee;
