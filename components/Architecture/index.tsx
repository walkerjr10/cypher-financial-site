"use client";

import { Element } from "react-scroll";
import styles from "./Architecture.module.sass";
import Container from "../Container";
import Caption from "../Caption";
import { coreFeatures, architecturalPatterns, aiModels } from "@/constants/architecture";
import {
    Hexagon,
    GitBranch,
    Atom,
    Crown,
    Funnel,
    Lightning,
    Scales,
    Brain,
    Robot,
    ChartLine,
    TreeStructure,
    Users,
    CheckCircle,
} from "@phosphor-icons/react";

const iconMap: { [key: string]: React.ElementType } = {
    Hexagon,
    GitBranch,
    Atom,
    Crown,
    Funnel,
    Lightning,
    Scales,
    Brain,
    Robot,
    ChartLine,
    TreeStructure,
    Users,
};

const Architecture = () => {
    return (
        <Element name="architecture">
            <section className={styles.architecture}>
                <Container>
                    <div className={styles.head}>
                        <Caption className={styles.caption}>Arquitetura</Caption>
                        <h2 className={styles.title}>
                            Cypher Hive Framework
                        </h2>
                        <p className={styles.subtitle}>
                            Arquitetura proprietária com orquestração inteligente,
                            processamento paralelo e auto-evolução contínua.
                        </p>
                    </div>

                    {/* Core Features */}
                    <div className={styles.coreFeatures}>
                        {coreFeatures.map((feature) => {
                            const IconComponent = iconMap[feature.icon];
                            return (
                                <div key={feature.id} className={styles.coreCard}>
                                    <div className={styles.coreIcon}>
                                        {IconComponent && (
                                            <IconComponent size={28} weight="duotone" />
                                        )}
                                    </div>
                                    <h3 className={styles.coreTitle}>{feature.title}</h3>
                                    <p className={styles.coreDesc}>{feature.description}</p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Architectural Patterns */}
                    <div className={styles.patternsSection}>
                        <h3 className={styles.sectionTitle}>Padrões Arquiteturais</h3>
                        <div className={styles.patternsGrid}>
                            {architecturalPatterns.map((pattern) => {
                                const IconComponent = iconMap[pattern.icon];
                                return (
                                    <div key={pattern.id} className={styles.patternCard}>
                                        <div className={styles.patternIcon}>
                                            {IconComponent && (
                                                <IconComponent size={24} weight="duotone" />
                                            )}
                                        </div>
                                        <div className={styles.patternContent}>
                                            <h4 className={styles.patternTitle}>{pattern.title}</h4>
                                            <p className={styles.patternDesc}>{pattern.description}</p>
                                            <ul className={styles.patternDetails}>
                                                {pattern.details.map((detail, index) => (
                                                    <li key={index}>
                                                        <CheckCircle size={14} weight="fill" />
                                                        <span>{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* AI Models */}
                    <div className={styles.modelsSection}>
                        <h3 className={styles.sectionTitle}>Modelos AI Proprietários</h3>
                        <div className={styles.modelsGrid}>
                            {aiModels.map((model) => {
                                const IconComponent = iconMap[model.icon];
                                return (
                                    <div key={model.id} className={styles.modelCard}>
                                        <div className={styles.modelIcon}>
                                            {IconComponent && (
                                                <IconComponent size={32} weight="duotone" />
                                            )}
                                        </div>
                                        <h4 className={styles.modelName}>{model.name}</h4>
                                        <p className={styles.modelDesc}>{model.description}</p>
                                        <div className={styles.modelTech}>
                                            <span>{model.technology}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </Container>
            </section>
        </Element>
    );
};

export default Architecture;
