"use client";

import { Element } from "react-scroll";
import { Link as LinkScroll } from "react-scroll";
import CountUp from "react-countup";
import styles from "./Hero.module.sass";
import Container from "../Container";
import { stats } from "@/constants/hives";
import { companyInfo } from "@/constants/navigation";
import { CalendarBlank, Hexagon, ArrowDown } from "@phosphor-icons/react";
import { TokenBTC, TokenETH, TokenSOL } from "@web3icons/react";

type Props = {
    onLoadindComplete: () => void;
};

const Hero = ({ onLoadindComplete }: Props) => {
    // Trigger load complete after component mounts
    if (typeof window !== "undefined") {
        setTimeout(onLoadindComplete, 100);
    }

    return (
        <Element className={styles.hero} name="home">
            <Container>
                <div className={styles.content}>
                    <div className={styles.mainSection}>
                        <div className={styles.inner}>
                            <div className={styles.badge}>
                                <Hexagon size={16} weight="fill" />
                                <span>Cypher Hive Framework</span>
                            </div>
                            <h1 className={styles.title}>
                                Inteligência Artificial
                                <span className={styles.highlight}> Multi-Agente</span>
                            </h1>
                            <p className={styles.subtitle}>
                                {companyInfo.slogan}
                            </p>
                            <div className={styles.actions}>
                                <LinkScroll
                                    to="contact"
                                    className={styles.primaryBtn}
                                    offset={-48}
                                    smooth
                                >
                                    <CalendarBlank size={20} weight="bold" />
                                    <span>Agendar Reunião</span>
                                </LinkScroll>
                                <LinkScroll
                                    to="hives"
                                    className={styles.secondaryBtn}
                                    offset={-100}
                                    smooth
                                >
                                    <span>Conhecer Tecnologia</span>
                                    <ArrowDown size={18} weight="bold" />
                                </LinkScroll>
                            </div>
                        </div>

                        <div className={styles.visual}>
                            <div className={styles.cryptoOrbit}>
                                <div className={styles.orbitRing}></div>
                                <div className={styles.orbitRing2}></div>

                                {/* Center Icon - BTC */}
                                <div className={styles.centerIcon}>
                                    <TokenBTC size={80} variant="branded" />
                                </div>

                                {/* Orbiting Icons - ETH and SOL */}
                                <div className={styles.orbitingIcons}>
                                    <div className={`${styles.orbitIcon} ${styles.orbit1}`}>
                                        <TokenETH size={48} variant="branded" />
                                    </div>
                                    <div className={`${styles.orbitIcon} ${styles.orbit2}`}>
                                        <TokenSOL size={48} variant="branded" />
                                    </div>
                                </div>

                                <div className={styles.centerGlow}></div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} className={styles.statCard}>
                                <div className={styles.statValue}>
                                    <CountUp
                                        start={0}
                                        end={stat.value}
                                        duration={2.5}
                                        decimals={stat.value % 1 !== 0 ? 1 : 0}
                                        enableScrollSpy
                                        scrollSpyOnce
                                    />
                                    <span className={styles.suffix}>{stat.suffix}</span>
                                </div>
                                <div className={styles.statLabel}>{stat.label}</div>
                                <div className={styles.statDesc}>{stat.description}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.backgroundElements}>
                    <div className={styles.gradientOrb1}></div>
                    <div className={styles.gradientOrb2}></div>
                    <div className={styles.gridLines}></div>
                </div>
            </Container>
        </Element>
    );
};

export default Hero;
