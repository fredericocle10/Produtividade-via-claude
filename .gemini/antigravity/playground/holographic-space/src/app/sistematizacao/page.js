"use client";

import styles from './page.module.css';

export default function Sistematizacao() {
    const pops = [
        { title: 'Fluxo de Licitações', category: 'Administrativo', code: 'POP-ADM-01', updated: '20/09/2026' },
        { title: 'Solicitação de Diárias', category: 'Financeiro', code: 'POP-FIN-03', updated: '15/08/2026' },
        { title: 'Emissão de Parecer Jurídico', category: 'Jurídico', code: 'POP-JUR-02', updated: '01/10/2026' },
        { title: 'Tramitação de Processos', category: 'Administrativo', code: 'POP-ADM-04', updated: '10/09/2026' },
        { title: 'Gestão de Arquivo Morto', category: 'Logística', code: 'POP-LOG-01', updated: '05/09/2026' },
    ];

    return (
        <div className={styles.container}>
            <div className={`${styles.header} glass-panel`}>
                <h2 className="h2">Sistematização</h2>
                <p className="text-muted">Repositório de Procedimentos Operacionais Padrão (POPs) e Fluxogramas.</p>

                <div className={styles.searchContainer}>
                    <input type="text" placeholder="Pesquisar POPs..." className={styles.searchInput} />
                </div>
            </div>

            <div className={styles.grid}>
                {pops.map((pop, index) => (
                    <div key={index} className={`${styles.card} glass-panel`}>
                        <div className={styles.categoryTag}>{pop.category}</div>
                        <h3 className={styles.title}>{pop.title}</h3>
                        <div className={styles.meta}>
                            <span className={styles.code}>{pop.code}</span>
                            <span className="text-muted">Atualizado: {pop.updated}</span>
                        </div>
                        <button className={styles.btnDownload}>
                            Visualizar PDF
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
