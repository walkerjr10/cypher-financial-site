"use client";

import cn from "classnames";
import styles from "./Socials.module.sass";
import { socials } from "@/constants/socials";
import {
    LinkedinLogo,
    XLogo,
    GithubLogo,
    DiscordLogo,
} from "@phosphor-icons/react";

const iconMap: { [key: string]: React.ElementType } = {
    LinkedinLogo,
    XLogo,
    GithubLogo,
    DiscordLogo,
};

type Props = {
    className?: string;
    small?: boolean;
};

const Socials = ({ className, small }: Props) => (
    <ul className={cn(styles.socials, className, { [styles.small]: small })}>
        {socials.map((social) => {
            const IconComponent = iconMap[social.icon];
            return (
                <li key={social.id}>
                    <a href={social.url} title={social.title}>
                        {IconComponent && (
                            <IconComponent size={small ? 20 : 24} weight="bold" />
                        )}
                    </a>
                </li>
            );
        })}
    </ul>
);

export default Socials;
