import { timeline } from '../data/osData';

const History = () => {
    return (
        <section className="section">
            <div className="container">
                <h1 className="section-title">История операционных систем</h1>
                <p className="section-subtitle">
                    От первых пакетных систем 1950-х до ИИ-ассистентов наших дней — как менялись операционные системы на протяжении десятилетий.
                </p>

                {/* Legend */}
                <div style={{display: 'flex', gap: 24, marginBottom: 40, flexWrap: 'wrap'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: 'var(--text-secondary)'}}>
                        <span style={{width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block'}}></span>
                        Веха
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: 'var(--text-secondary)'}}>
                        <span style={{width: 10, height: 10, borderRadius: '50%', background: 'var(--success)', display: 'inline-block'}}></span>
                        Релиз
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: 'var(--text-secondary)'}}>
                        <span style={{width: 10, height: 10, borderRadius: '50%', background: 'var(--warning)', display: 'inline-block'}}></span>
                        Инновация
                    </div>
                </div>

                <div className="timeline">
                    {timeline.map((event, index) => (
                        <div key={index} className="timeline-item">
                            <div className={`timeline-dot ${event.type}`}></div>
                            <div className="timeline-year">{event.year}</div>
                            <div className="timeline-title">{event.title}</div>
                            <div className="timeline-desc">{event.description}</div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="card" style={{marginTop: 48, borderLeft: '3px solid var(--accent)'}}>
                    <h2 style={{fontSize: '1.15rem', fontWeight: 700, marginBottom: 12}}>Итоги и тенденции</h2>
                    <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.8}}>
                        За последние 70 лет операционные системы прошли путь от текстовых терминалов до интеллектуальных платформ с голосовыми ассистентами. 
                        Главные тенденции сегодня — конвергенция настольных и мобильных ОС, интеграция искусственного интеллекта, 
                        усиление облачных технологий и рост важности безопасности и конфиденциальности данных. 
                        Linux продолжает доминировать на серверах и в облаке, Apple развивает собственную экосистему на ARM-чипах, 
                        а Microsoft делает ставку на ИИ-ассистента Copilot во всех своих продуктах.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default History;
