import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  const metrics = [
    { title: 'Atividades Ativas', value: 12, change: '+2', type: 'neutral' },
    { title: 'Pendentes', value: 5, change: '-1', type: 'warning' },
    { title: 'Concluídas (Mês)', value: 28, change: '+12%', type: 'success' },
    { title: 'Prazo Hoje', value: 3, change: 'Urgen.', type: 'danger' },
  ];

  const recentActivities = [
    { id: 1, title: 'Revisão de Contrato X', status: 'Em Análise', date: 'Hoje, 10:30' },
    { id: 2, title: 'Parecer Técnico Y', status: 'Pendente', date: 'Ontem, 16:45' },
    { id: 3, title: 'Organização de Arquivo', status: 'Concluído', date: '05/10, 09:00' },
  ];

  return (
    <div className={styles.container}>
      {/* Metrics Grid */}
      <section className={styles.metricsGrid}>
        {metrics.map((metric, index) => (
          <div key={index} className={`${styles.card} glass-panel`}>
            <h3 className={styles.metricTitle}>{metric.title}</h3>
            <div className={styles.metricValueContainer}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={`${styles.metricChange} ${styles[metric.type]}`}>
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </section>

      <div className={styles.contentGrid}>
        {/* Recent Activity */}
        <section className={`${styles.card} glass-panel ${styles.recentSection}`}>
          <div className={styles.sectionHeader}>
            <h2 className="h3">Atividades Recentes</h2>
            <Link href="/atividades/organizar" className={styles.link}>Ver todas</Link>
          </div>
          <div className={styles.list}>
            {recentActivities.map((activity) => (
              <div key={activity.id} className={styles.listItem}>
                <div className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{activity.title}</span>
                  <span className={styles.itemDate}>{activity.date}</span>
                </div>
                <span className={`${styles.statusBadge} ${styles[activity.status.toLowerCase().replace(' ', '')]}`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className={`${styles.card} glass-panel ${styles.actionsSection}`}>
          <h2 className="h3">Ações Rápidas</h2>
          <div className={styles.actionsGrid}>
            <Link href="/atividades/registrar" className={`${styles.actionButton} btn-primary`}>
              + Nova Atividade
            </Link>
            <Link href="/sistematizacao" className={styles.actionButtonSecondary}>
              Consultar POPs
            </Link>
            <Link href="/analise" className={styles.actionButtonSecondary}>
              Gerar Relatório
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
