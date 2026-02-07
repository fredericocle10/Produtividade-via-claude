"use client";

import styles from './page.module.css';

export default function Analise() {
    const barData = [
        { label: 'Jan', value: 40 },
        { label: 'Fev', value: 65 },
        { label: 'Mar', value: 35 },
        { label: 'Abr', value: 80 },
        { label: 'Mai', value: 55 },
        { label: 'Jun', value: 70 },
    ];

    const pieData = [
        { label: 'Concluído', value: 60, color: '#4ade80' },
        { label: 'Em Andamento', value: 25, color: '#2dd4bf' },
        { label: 'Pendente', value: 15, color: '#facc15' },
    ];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h2 className="h2">Análise de Dados</h2>
                <div className={styles.periodSelector}>
                    <button className={`${styles.periodBtn} ${styles.active}`}>Mensal</button>
                    <button className={styles.periodBtn}>Trimestral</button>
                    <button className={styles.periodBtn}>Anual</button>
                </div>
            </header>

            <div className={styles.grid}>
                <div className={`${styles.card} glass-panel`}>
                    <h3 className="h3">Produtividade Mensal</h3>
                    <div className={styles.barChart}>
                        {barData.map((item, index) => (
                            <div key={index} className={styles.barContainer}>
                                <div
                                    className={styles.bar}
                                    style={{ height: `${item.value}%` }}
                                    title={`${item.value} atividades`}
                                ></div>
                                <span className={styles.barLabel}>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`${styles.card} glass-panel`}>
                    <h3 className="h3">Status das Atividades</h3>
                    <div className={styles.pieContainer}>
                        <div
                            className={styles.pieChart}
                            style={{
                                background: `conic-gradient(
                   ${pieData[0].color} 0% ${pieData[0].value}%,
                   ${pieData[1].color} ${pieData[0].value}% ${pieData[0].value + pieData[1].value}%,
                   ${pieData[2].color} ${pieData[0].value + pieData[1].value}% 100%
                 )`
                            }}
                        >
                            <div className={styles.pieHole}></div>
                        </div>

                        <div className={styles.legend}>
                            {pieData.map((item, index) => (
                                <div key={index} className={styles.legendItem}>
                                    <span className={styles.legendColor} style={{ background: item.color }}></span>
                                    <span>{item.label}</span>
                                    <span className="text-muted">({item.value}%)</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.summaryGrid}>
                <div className={`${styles.summaryCard} glass-panel`}>
                    <span className="text-muted">Média de Conclusão</span>
                    <span className={styles.summaryValue}>4.2 <small>dias</small></span>
                </div>
                <div className={`${styles.summaryCard} glass-panel`}>
                    <span className="text-muted">Total de Atividades</span>
                    <span className={styles.summaryValue}>142</span>
                </div>
                <div className={`${styles.summaryCard} glass-panel`}>
                    <span className="text-muted">Eficiência</span>
                    <span className={styles.summaryValue}>94%</span>
                </div>
            </div>
        </div>
    );
}
