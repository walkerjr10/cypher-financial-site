"use client";

import { Element } from "react-scroll";
import styles from "./Diferencial.module.sass";
import Container from "../Container";
import Caption from "../Caption";
import { diferencial, piramideEscassez, analogias } from "@/constants/diferencial";
import {
    House,
    CookingPot,
    Cookie,
    Storefront,
    Medal,
    Star,
    FirstAid,
    Robot,
    Quotes,
    ArrowUp,
} from "@phosphor-icons/react";

const iconMap: { [key: string]: React.ElementType } = {
    House,
    CookingPot,
    Cookie,
    Storefront,
    Medal,
    Star,
    FirstAid,
    Robot,
};

const Diferencial = () => {
    // Reverse the pyramid so topo is at top visually
    const piramideReversed = [...piramideEscassez].reverse();

    return (
        <Element name="diferencial">
            <section className={styles.diferencial}>
                <Container>
                    <div className={styles.head}>
                        <Caption className={styles.caption}>Diferencial</Caption>
                        <h2 className={styles.title}>
                            {diferencial.headline}
                        </h2>
                        <p className={styles.subtitle}>
                            {diferencial.subtitle}
                        </p>
                    </div>

                    {/* Pirâmide de Escassez */}
                    <div className={styles.piramide}>
                        <h3 className={styles.piramideTitle}>A Pirâmide da Excelência</h3>
                        <div className={styles.piramideContainer}>
                            {piramideReversed.map((nivel, index) => {
                                const IconComponent = iconMap[nivel.icon];
                                const isTop = index === 0;
                                return (
                                    <div
                                        key={nivel.id}
                                        className={`${styles.piramideNivel} ${isTop ? styles.topo : ''}`}
                                        style={{ '--nivel': index } as React.CSSProperties}
                                    >
                                        <div className={styles.nivelIcon}>
                                            {IconComponent && (
                                                <IconComponent size={24} weight={isTop ? "fill" : "duotone"} />
                                            )}
                                        </div>
                                        <div className={styles.nivelContent}>
                                            <span className={styles.nivelTitulo}>{nivel.titulo}</span>
                                            <span className={styles.nivelQuantidade}>{nivel.quantidade}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className={styles.piramideInsight}>
                            <ArrowUp size={20} weight="bold" />
                            <span>Quanto mais sobe, mais raro fica</span>
                        </div>
                    </div>

                    {/* Analogias */}
                    <div className={styles.analogias}>
                        {analogias.map((analogia) => {
                            const IconComponent = iconMap[analogia.icon];
                            return (
                                <div key={analogia.id} className={styles.analogiaCard}>
                                    <div className={styles.analogiaIcon}>
                                        {IconComponent && (
                                            <IconComponent size={32} weight="duotone" />
                                        )}
                                    </div>
                                    <h3 className={styles.analogiaTitle}>{analogia.title}</h3>
                                    <div className={styles.equality}>
                                        <span className={styles.equalityLabel}>Cenário:</span>
                                        <span>{analogia.equality}</span>
                                    </div>
                                    <div className={styles.insight}>
                                        <span>{analogia.insight}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Quote */}
                    <div className={styles.quoteSection}>
                        <Quotes size={48} weight="fill" className={styles.quoteIcon} />
                        <blockquote className={styles.quote}>
                            {diferencial.quote}
                        </blockquote>
                        <p className={styles.finalQuote}>{diferencial.finalQuote}</p>
                        <div className={styles.tagline}>
                            <span>{diferencial.tagline}</span>
                        </div>
                    </div>
                </Container>
            </section>
        </Element>
    );
};

export default Diferencial;
