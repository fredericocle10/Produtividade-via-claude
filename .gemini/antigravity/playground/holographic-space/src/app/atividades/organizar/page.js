"use client";

import styles from './page.module.css';

export default function OrganizarAtividades() {
    const activities = [
        { id: 1, title: 'Revisão de Contrato de Limpeza', type: 'Processo', priority: 'Alta', status: 'Em Análise', assignee: 'João Silva', deadline: '10/10/2026' },
        { id: 2, title: 'Parecer sobre Portaria 123/26', type: 'Parecer', priority: 'Média', status: 'Pendente', assignee: 'Maria Souza', deadline: '15/10/2026' },
        { id: 3, title: 'Planejamento Orçamentário 2027', type: 'Reunião', priority: 'Urgente', status: 'Agendado', assignee: 'Pedro Santos', deadline: '12/10/2026' },
        { id: 4, title: 'Atualização do Inventário', type: 'Organização', priority: 'Baixa', status: 'Concluído', assignee: 'Ana Oliveira', deadline: '20/10/2026' },
        { id: 5, title: 'Resposta ao Ofício 45/26', type: 'Outros', priority: 'Média', status: 'Pendente', assignee: 'Carlos Lima', deadline: '11/10/2026' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.controls}>
                <div className={styles.searchContainer}>
                    <input type="text" placeholder="Buscar atividades..." className={styles.searchInput} />
                    <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                </div>

                <div className={styles.filters}>
                    <select className={styles.filterSelect}>
                        <option>Todos os Status</option>
                        <option>Pendente</option>
                        <option>Em Análise</option>
                        <option>Concluído</option>
                    </select>
                    <select className={styles.filterSelect}>
                        <option>Todas Prioridades</option>
                        <option>Alta</option>
                        <option>Média</option>
                        <option>Baixa</option>
                    </select>
                </div>
            </div>

            <div className={styles.grid}>
                {activities.map((activity) => (
                    <div key={activity.id} className={`${styles.card} glass-panel`}>
                        <div className={styles.cardHeader}>
                            <span className={`${styles.tag} ${styles.typeTag}`}>{activity.type}</span>
                            <span className={`${styles.tag} ${styles[activity.priority.toLowerCase()]}`}>{activity.priority}</span>
                        </div>

                        <h3 className={styles.cardTitle}>{activity.title}</h3>

                        <div className={styles.cardMeta}>
                            <div className={styles.metaItem}>
                                <span className="text-muted">Resp:</span> {activity.assignee}
                            </div>
                            <div className={styles.metaItem}>
                                <span className="text-muted">Prazo:</span> {activity.deadline}
                            </div>
                        </div>

                        <div className={styles.cardFooter}>
                            <span className={`${styles.statusIndicator} ${styles[activity.status.toLowerCase().replace(' ', '')]}`}>
                                {activity.status}
                            </span>
                            <button className={styles.btnDetails}>Detalhes</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
