"use client";

import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

const getPageTitle = (pathname) => {
    if (pathname === '/') return 'Dashboard';
    if (pathname.startsWith('/atividades/registrar')) return 'Registrar Atividade';
    if (pathname.startsWith('/atividades/organizar')) return 'Organizar Atividades';
    if (pathname.startsWith('/sistematizacao')) return 'Sistematização';
    if (pathname.startsWith('/analise')) return 'Análise de Dados';
    if (pathname.startsWith('/planejamento')) return 'Planejamento';
    return 'SGA';
};

export default function Header() {
    const pathname = usePathname();
    const title = getPageTitle(pathname);
    const date = new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <header className={styles.header}>
            <div className={styles.titleContainer}>
                <h1 className={styles.title}>{title}</h1>
                <p className={styles.date}>{date}</p>
            </div>

            <div className={styles.actions}>
                <button className={styles.iconBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                </button>
                <button className={styles.iconBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
