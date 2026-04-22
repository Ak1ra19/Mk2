import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { operatingSystems } from '../data/osData';

const OsDetail = () => {
    const { id } = useParams();
    const os = operatingSystems.find(o => o.id === id);

    if (!os) {
        return (
            <section className="section">
                <div className="container">
                    <Link to="/overview" className="back-link"><ArrowLeft size={18} /> Назад к обзору</Link>
                    <h1 className="section-title">ОС не найдена</h1>
                </div>
            </section>
        );
    }

    return (
        <section className="section">
            <div className="container">
                <Link to="/overview" className="back-link"><ArrowLeft size={18} /> Назад к обзору</Link>

                <div className="os-header">
                    <div className="os-logo" style={{background: `${os.color}15`, fontSize: '3.5rem'}}>
                        {os.logo}
                    </div>
                    <div>
                        <h1 style={{fontSize: '2rem', fontWeight: 800}}>{os.name}</h1>
                        <div className="os-meta">
                            <span className="tag">{os.type}</span>
                            <span className="tag-green tag">{os.license}</span>
                            <span className="tag-yellow tag">{os.year} г.</span>
                            {os.marketShare && <span className="tag">{os.marketShare}</span>}
                        </div>
                    </div>
                </div>

                <div className="grid-2">
                    {/* Left Column */}
                    <div>
                        <div className="card" style={{marginBottom: 24}}>
                            <h2 style={{fontSize: '1.15rem', fontWeight: 700, marginBottom: 12}}>Описание</h2>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.8}}>
                                {os.description}
                            </p>
                        </div>

                        <div className="card" style={{marginBottom: 24}}>
                            <h2 style={{fontSize: '1.15rem', fontWeight: 700, marginBottom: 12}}>Информация</h2>
                            <table style={{width: '100%', fontSize: '0.875rem'}}>
                                <tbody>
                                    <tr>
                                        <td style={{padding: '8px 0', color: 'var(--text-muted)', width: '40%'}}>Разработчик</td>
                                        <td style={{padding: '8px 0', color: 'var(--text-primary)', fontWeight: 500}}>{os.developer}</td>
                                    </tr>
                                    <tr>
                                        <td style={{padding: '8px 0', color: 'var(--text-muted)', borderTop: '1px solid var(--border)'}}>Год создания</td>
                                        <td style={{padding: '8px 0', color: 'var(--text-primary)', fontWeight: 500, borderTop: '1px solid var(--border)'}}>{os.year}</td>
                                    </tr>
                                    <tr>
                                        <td style={{padding: '8px 0', color: 'var(--text-muted)', borderTop: '1px solid var(--border)'}}>Тип</td>
                                        <td style={{padding: '8px 0', color: 'var(--text-primary)', fontWeight: 500, borderTop: '1px solid var(--border)'}}>{os.type}</td>
                                    </tr>
                                    <tr>
                                        <td style={{padding: '8px 0', color: 'var(--text-muted)', borderTop: '1px solid var(--border)'}}>Лицензия</td>
                                        <td style={{padding: '8px 0', color: 'var(--text-primary)', fontWeight: 500, borderTop: '1px solid var(--border)'}}>{os.license}</td>
                                    </tr>
                                    <tr>
                                        <td style={{padding: '8px 0', color: 'var(--text-muted)', borderTop: '1px solid var(--border)'}}>Применение</td>
                                        <td style={{padding: '8px 0', color: 'var(--text-primary)', fontWeight: 500, borderTop: '1px solid var(--border)'}}>{os.usage}</td>
                                    </tr>
                                    {os.marketShare && (
                                        <tr>
                                            <td style={{padding: '8px 0', color: 'var(--text-muted)', borderTop: '1px solid var(--border)'}}>Доля рынка</td>
                                            <td style={{padding: '8px 0', color: 'var(--accent-light)', fontWeight: 600, borderTop: '1px solid var(--border)'}}>{os.marketShare}</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div>
                        <div className="card" style={{marginBottom: 24}}>
                            <h2 style={{fontSize: '1.15rem', fontWeight: 700, marginBottom: 12}}>Ключевые возможности</h2>
                            <div className="feature-grid">
                                {os.features.map((f, i) => (
                                    <div key={i} className="feature-item">{f}</div>
                                ))}
                            </div>
                        </div>

                        <div className="card">
                            <h2 style={{fontSize: '1.15rem', fontWeight: 700, marginBottom: 4}}>Плюсы и минусы</h2>
                            <div className="pros-cons">
                                <div>
                                    <h3 style={{fontSize: '0.85rem', color: 'var(--success)', fontWeight: 600, marginBottom: 8}}>Преимущества</h3>
                                    <ul className="pros-list">
                                        {os.pros.map((p, i) => <li key={i}>{p}</li>)}
                                    </ul>
                                </div>
                                <div>
                                    <h3 style={{fontSize: '0.85rem', color: 'var(--danger)', fontWeight: 600, marginBottom: 8}}>Недостатки</h3>
                                    <ul className="cons-list">
                                        {os.cons.map((c, i) => <li key={i}>{c}</li>)}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OsDetail;
