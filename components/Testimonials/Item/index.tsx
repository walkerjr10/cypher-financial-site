"use client";

import cn from "classnames";
import styles from "./Item.module.sass";

type Props = {
    className?: string;
    item: {
        id: string;
        name: string;
        role: string;
        avatarUrl: string;
        comment: string;
        metric?: string;
    };
};

const Item = ({ className, item }: Props) => (
    <div className={cn(styles.item, className)}>
        {item.metric && (
            <div className={styles.metric}>{item.metric}</div>
        )}
        <blockquote className={styles.quote}>{item.comment}</blockquote>
        <div className={styles.details}>
            <div className={styles.avatar}>
                <span>{item.name.charAt(0)}</span>
            </div>
            <div>
                <div className={styles.name}>{item.name}</div>
                <div className={styles.role}>{item.role}</div>
            </div>
        </div>
    </div>
);

export default Item;
