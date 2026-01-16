"use client";

import Image from "next/image";
import { Link as LinkScroll } from "react-scroll";
import styles from "./Footer.module.sass";
import Container from "../Container";
import Subscribe from "../Subscribe";
import Socials from "../Socials";
import { navigation, footerLinks, companyInfo } from "@/constants/navigation";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <Container className={styles.container}>
                <div className={styles.main}>
                    <div className={styles.brand}>
                        <div className={styles.logo}>
                            <Image
                                src="/images/cypherbranding/Logo horizontal - White.png"
                                width={160}
                                height={44}
                                alt="Cypher Financial"
                                style={{ objectFit: "contain" }}
                            />
                        </div>
                        <p className={styles.tagline}>
                            {companyInfo.slogan}
                        </p>
                        <Socials className={styles.socials} />
                    </div>

                    <div className={styles.links}>
                        <div className={styles.linkGroup}>
                            <h4 className={styles.linkTitle}>Produto</h4>
                            <ul>
                                {footerLinks.produto.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href}>{link.title}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.linkGroup}>
                            <h4 className={styles.linkTitle}>Empresa</h4>
                            <ul>
                                {footerLinks.empresa.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href}>{link.title}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.linkGroup}>
                            <h4 className={styles.linkTitle}>Recursos</h4>
                            <ul>
                                {footerLinks.recursos.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href}>{link.title}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.linkGroup}>
                            <h4 className={styles.linkTitle}>Legal</h4>
                            <ul>
                                {footerLinks.legal.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href}>{link.title}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className={styles.newsletter}>
                        <Subscribe />
                    </div>
                </div>

                <div className={styles.bottom}>
                    <div className={styles.copyright}>
                        © {companyInfo.year} {companyInfo.name}. Todos os direitos reservados.
                    </div>
                    <nav className={styles.nav}>
                        <ul>
                            {navigation.map((link) => (
                                <li key={link.id}>
                                    <LinkScroll
                                        to={link.element}
                                        offset={link.offset}
                                        smooth
                                    >
                                        {link.title}
                                    </LinkScroll>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
