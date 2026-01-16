"use client";

import { PaperPlaneTilt } from "@phosphor-icons/react";
import styles from "./Subscribe.module.sass";

const Subscribe = () => {
    return (
        <div className={styles.subscribe}>
            <h2 className={styles.title}>Receba novidades</h2>
            <p className={styles.text}>
                Atualizações sobre produto, insights de mercado e artigos técnicos.
            </p>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                <input
                    type="email"
                    placeholder="seu@email.com"
                    required
                />
                <button type="submit">
                    <PaperPlaneTilt size={20} weight="bold" />
                </button>
            </form>
        </div>
    );
};

export default Subscribe;
