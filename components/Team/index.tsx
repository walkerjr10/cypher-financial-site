"use client";

import { Element } from "react-scroll";
import Image from "next/image";
import Link from "next/link";
import { LinkedinLogo } from "@phosphor-icons/react";
import styles from "./Team.module.sass";
import Container from "../Container";
import Caption from "../Caption";
import { teamMembers } from "@/constants/team";

type Props = {};

const Team = ({}: Props) => {
    return (
        <Element className={styles.team} name="team">
            <Container className={styles.container}>
                <div className={styles.head}>
                    <Caption className={styles.caption}>Nossa Equipe</Caption>
                    <h2 className={styles.title}>
                        Liderança e Visão Estratégica
                    </h2>
                    <p className={styles.subtitle}>
                        Experiência em investimentos, gestão e tecnologia unidas por uma visão comum.
                    </p>
                </div>

                <div className={styles.grid}>
                    {teamMembers.map((member, index) => (
                        <div
                            key={member.id}
                            className={styles.card}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className={styles.avatar}>
                                <div className={styles.avatarPlaceholder}>
                                    <span>{member.name.charAt(0)}</span>
                                </div>
                            </div>
                            <div className={styles.info}>
                                <h4 className={styles.name}>{member.name}</h4>
                                <p className={styles.role}>{member.role}</p>
                            </div>
                            <Link
                                href={member.linkedIn}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.linkedin}
                            >
                                <LinkedinLogo weight="fill" size={20} />
                            </Link>
                        </div>
                    ))}
                </div>
            </Container>
        </Element>
    );
};

export default Team;
