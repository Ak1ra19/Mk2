import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, Smartphone, Server, Cpu, BookOpen, BarChart3 } from 'lucide-react';

const Home = () => {
    return (
        <>
            <section className="hero">
                <div className="container">
                    <div className="hero-badge">📘 Информационный ресурс</div>
                    <h1>
                        Всё об <span className="gradient">операционных системах</span>
                    </h1>
                    <p>
                        Узнай, что такое операционная система, какие они бывают, чем отличаются друг от друга и какую выбрать для своих задач.
                    </p>
                    <div className="hero-actions">
                        <Link to="/types" className="btn btn-primary">
                            Виды ОС <ArrowRight size={18} />
                        </Link>
                        <Link to="/overview" className="btn btn-secondary">
                            <BookOpen size={18} /> Обзор систем
                        </Link>
                    </div>

                    <div className="stat-grid">
                        <div className="stat-card">
                            <div className="stat-icon">🖥️</div>
                            <div className="stat-value">6+</div>
                            <div className="stat-label">Типов ОС</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">💻</div>
                            <div className="stat-value">6</div>
                            <div className="stat-label">Детальных обзоров</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">📊</div>
                            <div className="stat-value">15</div>
                            <div className="stat-label">Событий в истории</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">⚖️</div>
                            <div className="stat-value">8</div>
                            <div className="stat-label">Критериев сравнения</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="section-title">Что такое операционная система?</h2>
                    <p className="section-subtitle" style={{maxWidth: 800}}>
                        Операционная система (ОС) — это базовое программное обеспечение, которое управляет аппаратными ресурсами компьютера и предоставляет интерфейс для запуска прикладных программ. Без ОС компьютер — просто набор электронных компонентов.
                    </p>

                    <div className="grid-3">
                        <div className="card">
                            <Cpu size={28} style={{color: 'var(--accent-light)', marginBottom: 16}} />
                            <h3 style={{fontSize: '1.1rem', fontWeight: 700, marginBottom: 8}}>Управление ресурсами</h3>
                            <p style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>
                                ОС распределяет процессорное время, оперативную память, дисковое пространство и доступ к периферийным устройствам между запущенными программами.
                            </p>
                        </div>
                        <div className="card">
                            <Monitor size={28} style={{color: 'var(--accent-light)', marginBottom: 16}} />
                            <h3 style={{fontSize: '1.1rem', fontWeight: 700, marginBottom: 8}}>Пользовательский интерфейс</h3>
                            <p style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>
                                Графический (GUI) или командный (CLI) интерфейс позволяет пользователю взаимодействовать с компьютером — запускать программы, управлять файлами.
                            </p>
                        </div>
                        <div className="card">
                            <Server size={28} style={{color: 'var(--accent-light)', marginBottom: 16}} />
                            <h3 style={{fontSize: '1.1rem', fontWeight: 700, marginBottom: 8}}>Абстракция оборудования</h3>
                            <p style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>
                                ОС скрывает сложность оборудования через драйверы и API, позволяя программам работать на разных устройствах без изменений.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" style={{background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)'}}>
                <div className="container">
                    <h2 className="section-title center">Разделы сайта</h2>
                    <p className="section-subtitle center">Изучайте операционные системы шаг за шагом.</p>

                    <div className="grid-3">
                        <Link to="/types" className="card" style={{textAlign: 'center', cursor: 'pointer'}}>
                            <Monitor size={36} style={{color: 'var(--accent-light)', margin: '0 auto 16px'}} />
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>Виды ОС</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>Настольные, мобильные, серверные, встраиваемые и другие типы</p>
                        </Link>
                        <Link to="/overview" className="card" style={{textAlign: 'center', cursor: 'pointer'}}>
                            <Smartphone size={36} style={{color: 'var(--accent-light)', margin: '0 auto 16px'}} />
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>Обзор ОС</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>Детальный разбор Windows, macOS, Linux, Android, iOS</p>
                        </Link>
                        <Link to="/comparison" className="card" style={{textAlign: 'center', cursor: 'pointer'}}>
                            <BarChart3 size={36} style={{color: 'var(--accent-light)', margin: '0 auto 16px'}} />
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>Сравнение</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>Таблица сравнения по ключевым параметрам</p>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
