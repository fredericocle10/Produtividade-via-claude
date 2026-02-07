"use client";

import styles from './page.module.css';

export default function RegistrarAtividade() {
    return (
        <div className={styles.container}>
            <div className={`${styles.card} glass-panel`}>
                <div className={styles.header}>
                    <h2 className="h2">Nova Atividade</h2>
                    <p className="text-muted">Preencha os dados abaixo para registrar uma nova tarefa.</p>
                </div>

                <form className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="title" className={styles.label}>Título da Atividade</label>
                        <input type="text" id="title" className={styles.input} placeholder="Ex: Parecer sobre Licitação 01/24" />
                    </div>

                    <div className={styles.row}>
                        <div className={styles.formGroup}>
                            <label htmlFor="type" className={styles.label}>Tipo</label>
                            <select id="type" className={styles.select}>
                                <option value="">Selecione...</option>
                                <option value="processo">Processo Administrativo</option>
                                <option value="parecer">Parecer Jurídico</option>
                                <option value="reuniao">Reunião</option>
                                <option value="organizacao">Organização Interna</option>
                                <option value="outros">Outros</option>
                            </select>
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="priority" className={styles.label}>Prioridade</label>
                            <select id="priority" className={styles.select}>
                                <option value="baixa">Baixa</option>
                                <option value="media" selected>Média</option>
                                <option value="alta">Alta</option>
                                <option value="urgente">Urgente</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.formGroup}>
                            <label htmlFor="deadline" className={styles.label}>Prazo</label>
                            <input type="date" id="deadline" className={styles.input} />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="assignee" className={styles.label}>Responsável</label>
                            <input type="text" id="assignee" className={styles.input} placeholder="Nome do servidor" />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="description" className={styles.label}>Descrição Detalhada</label>
                        <textarea id="description" className={styles.textarea} rows="5" placeholder="Descreva os detalhes da atividade..."></textarea>
                    </div>

                    <div className={styles.actions}>
                        <button type="button" className={styles.btnCancel}>Cancelar</button>
                        <button type="submit" className="btn-primary">Registrar Atividade</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
