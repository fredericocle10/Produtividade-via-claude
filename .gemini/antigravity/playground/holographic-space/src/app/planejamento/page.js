"use client";

import styles from './page.module.css';

export default function Planejamento() {
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

    const events = [
        { day: 5, title: 'Reunião Geral', type: 'reuniao' },
        { day: 10, title: 'Entrega Parecer X', type: 'processo' },
        { day: 15, title: 'Prazo Limite', type: 'urgente' },
        { day: 24, title: 'Auditoria', type: 'organizacao' },
    ];

    const getEventsForDay = (day) => events.filter(e => e.day === day);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.titleGroup}>
                    <h2 className="h2">Planejamento</h2>
                    <p className="text-muted">Outubro 2026</p>
                </div>
                <div className={styles.controls}>
                    <button className={styles.navBtn}>&lt;</button>
                    <button className={styles.todayBtn}>Hoje</button>
                    <button className={styles.navBtn}>&gt;</button>
                </div>
            </header>

            <div className={`${styles.calendar} glass-panel`}>
                {weekDays.map(day => (
                    <div key={day} className={styles.weekDay}>{day}</div>
                ))}

                {/* Empty cells for previous month padding (example starting Tuesday) */}
                <div className={styles.dayCellOther}>29</div>
                <div className={styles.dayCellOther}>30</div>

                {days.map(day => {
                    const dayEvents = getEventsForDay(day);
                    return (
                        <div key={day} className={styles.dayCell}>
                            <span className={`${styles.dayNumber} ${day === 7 ? styles.today : ''}`}>{day}</span>
                            <div className={styles.eventsList}>
                                {dayEvents.map((event, idx) => (
                                    <div key={idx} className={`${styles.event} ${styles[event.type]}`}>
                                        {event.title}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
