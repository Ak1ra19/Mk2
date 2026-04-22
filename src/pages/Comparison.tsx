import { operatingSystems } from '../data/osData';

const Comparison = () => {
    return (
        <section className="section">
            <div className="container">
                <h1 className="section-title">Сравнение операционных систем</h1>
                <p className="section-subtitle">
                    Наглядная таблица для сравнения ключевых характеристик самых популярных операционных систем.
                </p>

                <div style={{overflowX: 'auto', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)'}}>
                    <table className="comparison-table">
                        <thead>
                            <tr>
                                <th>ОС</th>
                                <th>Разработчик</th>
                                <th>Тип</th>
                                <th>Лицензия</th>
                                <th>Год</th>
                                <th>Доля рынка</th>
                                <th>Применение</th>
                            </tr>
                        </thead>
                        <tbody>
                            {operatingSystems.map((os) => (
                                <tr key={os.id}>
                                    <td style={{fontWeight: 600, color: 'var(--text-primary)'}}>
                                        <span style={{marginRight: 8}}>{os.logo}</span>
                                        {os.name}
                                    </td>
                                    <td>{os.developer}</td>
                                    <td><span className="tag" style={{fontSize: '0.7rem'}}>{os.type}</span></td>
                                    <td>
                                        <span className={`tag ${os.license === 'Проприетарная' ? 'tag-red' : 'tag-green'}`} style={{fontSize: '0.7rem'}}>
                                            {os.license}
                                        </span>
                                    </td>
                                    <td>{os.year}</td>
                                    <td style={{color: 'var(--accent-light)', fontWeight: 500}}>{os.marketShare || '—'}</td>
                                    <td style={{fontSize: '0.8rem'}}>{os.usage}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Criteria Comparison */}
                <div style={{marginTop: 64}}>
                    <h2 className="section-title">По каким критериям выбирать ОС?</h2>
                    <p className="section-subtitle">Ключевые факторы, которые стоит учитывать при выборе операционной системы.</p>

                    <div className="grid-2">
                        <div className="card" style={{borderLeft: '3px solid var(--accent)'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>🎯 Назначение</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Для игр лучше Windows, для разработки — macOS или Linux, для сервера — Linux. Выбор зависит от задачи.
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid var(--success)'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>💰 Стоимость</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Linux и Android бесплатны. Windows и macOS требуют покупки лицензии или оборудования Apple.
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid var(--warning)'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>🛡️ Безопасность</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Linux считается самой безопасной из-за открытости кода. macOS и iOS также имеют высокий уровень защиты.
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid var(--danger)'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>📦 Совместимость ПО</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Windows поддерживает наибольшее кол-во программ. Некоторое ПО (Adobe, Office) недоступно для Linux.
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid #a78bfa'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>🎨 Кастомизация</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Linux — полная свобода настройки. Android — высокая. macOS и iOS — минимальная кастомизация.
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid #f472b6'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>📈 Производительность</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Linux и macOS эффективнее используют ресурсы. Windows потребляет больше RAM и дискового пространства.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Comparison;
