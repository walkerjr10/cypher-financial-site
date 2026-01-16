"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useScrollPosition } from "@n8tb1t/use-scroll-position";
import { Link as LinkScroll } from "react-scroll";
import { disablePageScroll, enablePageScroll } from "scroll-lock";
import cn from "classnames";
import styles from "./Header.module.sass";
import Container from "../Container";
import Socials from "../Socials";
import { navigation } from "@/constants/navigation";
import { List, X, Envelope } from "@phosphor-icons/react";

const Header = () => {
    const [scrolled, setScrolled] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);

    useEffect(() => {
        setScrolled(window.scrollY > 32);
    }, []);

    useScrollPosition(
        ({ currPos }) => setScrolled(currPos.y < -32),
        [scrolled]
    );

    const toggleMenu = () => {
        if (open) {
            setOpen(false);
            enablePageScroll();
        } else {
            setOpen(true);
            disablePageScroll();
        }
    };

    const closeMenu = () => {
        if (open) {
            setOpen(false);
            enablePageScroll();
        }
    };

    return (
        <header className={cn(styles.header, { [styles.scrolled]: scrolled })}>
            <Container className={styles.container}>
                <LinkScroll className={styles.logo} to="home">
                    <Image
                        src="/images/cypherbranding/Logo horizontal - Color.png"
                        width={160}
                        height={44}
                        alt="Cypher Financial"
                        style={{ objectFit: "contain" }}
                    />
                </LinkScroll>

                <nav className={cn(styles.nav, { [styles.open]: open })}>
                    <div className={styles.navInner}>
                        <ul className={styles.navList}>
                            {navigation.map((link) => (
                                <li key={link.id}>
                                    <LinkScroll
                                        onClick={closeMenu}
                                        activeClass={styles.active}
                                        to={link.element}
                                        offset={link.offset}
                                        spy
                                        smooth
                                    >
                                        {link.title}
                                    </LinkScroll>
                                </li>
                            ))}
                        </ul>
                        <Socials className={styles.socials} small />
                    </div>
                </nav>

                <LinkScroll
                    to="contact"
                    className={styles.cta}
                    offset={-48}
                    spy
                    smooth
                >
                    <Envelope size={18} weight="bold" />
                    <span>Falar com Especialista</span>
                </LinkScroll>

                <button
                    className={cn(styles.burger, { [styles.active]: open })}
                    onClick={toggleMenu}
                >
                    <List size={24} weight="bold" />
                    <X size={24} weight="bold" />
                </button>
            </Container>
        </header>
    );
};

export default Header;
