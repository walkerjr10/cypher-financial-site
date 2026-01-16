"use client";

import { Element } from "react-scroll";
import styles from "./HowItWorks.module.sass";
import Container from "../Container";
import Caption from "../Caption";
import { steps } from "@/constants/howItWorks";
import {
    Broadcast,
    FlowArrow,
    Funnel,
    Rocket,
} from "@phosphor-icons/react";

const iconMap: { [key: string]: React.ElementType } = {
    Broadcast,
    FlowArrow,
    Funnel,
    Rocket,
};

const HowItWorks = () => {
    return (
        <Element name="how-it-works">
            <section className={styles.howItWorks}>
                <Container>
                    <div className={styles.head}>
                        <Caption className={styles.caption}>Processo</Caption>
                        <h2 className={styles.title}>
                            Como Funciona
                        </h2>
                        <p className={styles.subtitle}>
                            Do input de dados até a recomendação final, cada etapa
                            é otimizada para máxima precisão e velocidade.
                        </p>
                    </div>

                    <div className={styles.stepsGrid}>
                        {steps.map((step) => {
                            const IconComponent = iconMap[step.icon];
                            return (
                                <div key={step.id} className={styles.stepCard}>
                                    <div className={styles.stepHeader}>
                                        <div
                                            className={styles.stepIcon}
                                            style={{ background: step.gradient }}
                                        >
                                            {IconComponent && (
                                                <IconComponent size={28} weight="fill" />
                                            )}
                                        </div>
                                        <div className={styles.stepNumber}>
                                            Passo {step.step}
                                        </div>
                                    </div>
                                    <h3 className={styles.stepTitle}>{step.title}</h3>
                                    <p className={styles.stepDesc}>{step.description}</p>
                                    <div className={styles.tags}>
                                        {step.tags.map((tag, index) => (
                                            <span key={index} className={styles.tag}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    {step.step < 4 && (
                                        <div className={styles.connector}>
                                            <div className={styles.connectorLine}></div>
                                            <div className={styles.connectorDot}></div>
                                        </div>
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

export default HowItWorks;
