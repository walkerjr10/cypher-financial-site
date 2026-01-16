"use client";

import { Element } from "react-scroll";
import styles from "./CTA.module.sass";
import Container from "../Container";
import { companyInfo } from "@/constants/navigation";
import {
    Envelope,
    Phone,
    CheckCircle,
    CalendarBlank,
    Buildings,
} from "@phosphor-icons/react";

const benefits = [
    "Implementação personalizada",
    "Documentação técnica completa",
    "Suporte técnico dedicado 24/7",
    "SLA enterprise garantido",
];

const CTA = () => {
    return (
        <Element name="contact">
            <section className={styles.cta}>
                <Container>
                    <div className={styles.wrapper}>
                        <div className={styles.content}>
                            <h2 className={styles.title}>
                                Pronto para Transformar suas Operações?
                            </h2>
                            <p className={styles.subtitle}>
                                Junte-se às principais instituições que já utilizam
                                o poder da inteligência artificial da Cypher Financial.
                            </p>

                            <div className={styles.benefits}>
                                {benefits.map((benefit, index) => (
                                    <div key={index} className={styles.benefitItem}>
                                        <CheckCircle size={20} weight="fill" />
                                        <span>{benefit}</span>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.buttons}>
                                <a
                                    href={`mailto:${companyInfo.email}`}
                                    className={styles.primaryBtn}
                                >
                                    <CalendarBlank size={20} weight="bold" />
                                    <span>Agendar Reunião</span>
                                </a>
                                <a
                                    href={`mailto:${companyInfo.email}`}
                                    className={styles.secondaryBtn}
                                >
                                    <Buildings size={20} weight="bold" />
                                    <span>Contato Institucional</span>
                                </a>
                            </div>
                        </div>

                        <div className={styles.contactCard}>
                            <div className={styles.cardHeader}>
                                <Buildings size={24} weight="duotone" />
                                <span>Enterprise Solutions</span>
                            </div>
                            <div className={styles.contactInfo}>
                                <a
                                    href={`mailto:${companyInfo.email}`}
                                    className={styles.contactItem}
                                >
                                    <Envelope size={20} weight="bold" />
                                    <span>{companyInfo.email}</span>
                                </a>
                                <a
                                    href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                                    className={styles.contactItem}
                                >
                                    <Phone size={20} weight="bold" />
                                    <span>{companyInfo.phone}</span>
                                </a>
                            </div>
                            <div className={styles.cardMessage}>
                                Nossa equipe está disponível 24/7 para ajudar você
                                a implementar a solução ideal para suas necessidades.
                            </div>
                            <div className={styles.cardFooter}>
                                — Time {companyInfo.name}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </Element>
    );
};

export default CTA;
