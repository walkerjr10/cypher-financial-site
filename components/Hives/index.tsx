"use client";

import { Element } from "react-scroll";
import styles from "./Hives.module.sass";
import Container from "../Container";
import Caption from "../Caption";
import { hives } from "@/constants/hives";
import {
    Brain,
    Pulse,
    Database,
    Lightning,
    Fingerprint,
    ChartPieSlice,
    Cube,
    Lock,
} from "@phosphor-icons/react";

const iconMap: { [key: string]: React.ElementType } = {
    Brain,
    Pulse,
    Database,
    Lightning,
    Fingerprint,
    ChartPieSlice,
    Cube,
};

const Hives = () => {
    return (
        <Element name="hives">
            <section className={styles.hives}>
                <Container>
                    <div className={styles.head}>
                        <Caption className={styles.caption}>Tecnologia</Caption>
                        <h2 className={styles.title}>
                            7 Hives Especializados
                        </h2>
                        <p className={styles.subtitle}>
                            Cada Hive opera com agentes especializados e processos proprietários
                            de validação que garantem precisão e consistência em cada análise.
                        </p>
                    </div>

                    <div className={styles.grid}>
                        {hives.map((hive) => {
                            const IconComponent = iconMap[hive.icon];
                            return (
                                <div
                                    key={hive.id}
                                    className={`${styles.card} ${hive.isSecret ? styles.secret : ""}`}
                                    style={{ "--gradient": hive.gradientStyle } as React.CSSProperties}
                                >
                                    <div className={styles.iconWrapper}>
                                        <div
                                            className={styles.iconBg}
                                            style={{ background: hive.gradientStyle }}
                                        />
                                        {IconComponent && (
                                            <IconComponent
                                                size={32}
                                                weight="duotone"
                                                className={styles.icon}
                                            />
                                        )}
                                    </div>
                                    <h3 className={styles.hiveName}>
                                        {hive.name}
                                        {hive.isSecret && (
                                            <Lock size={16} weight="bold" className={styles.lockIcon} />
                                        )}
                                    </h3>
                                    <p className={styles.hiveDesc}>{hive.description}</p>
                                    {hive.isSecret && (
                                        <div className={styles.secretBadge}>Classificado</div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                </Container>
            </section>
        </Element>
    );
};

export default Hives;
