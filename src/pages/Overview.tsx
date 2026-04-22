import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { operatingSystems } from '../data/osData';

const Overview = () => {
    return (
        <section className="section">
            <div className="container">
                <h1 className="section-title">Обзор операционных систем</h1>
                <p className="section-subtitle">
                    Подробный разбор самых популярных операционных систем: возможности, преимущества, недостатки и области применения.
                </p>

                <div className="grid-2">
                    {operatingSystems.map((os) => (
                        <Link to={`/overview/${os.id}`} key={os.id} className="card" style={{cursor: 'pointer'}}>
                            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16}}>
                                <div className="os-logo" style={{background: `${os.color}15`, fontSize: '2.5rem', width: 64, height: 64, borderRadius: 16}}>
                                    {os.logo}
                                </div>
                                <div>
                                    <h2 style={{fontSize: '1.15rem', fontWeight: 700}}>{os.name}</h2>
                                    <div className="os-meta">
                                        <span className="tag">{os.type}</span>
                                        <span className="tag-green tag">{os.license}</span>
                                    </div>
                                </div>
                            </div>
                            <p style={{fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.7}}>
                                {os.description.slice(0, 160)}...
                            </p>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>
                                    {os.developer} · {os.year}
                                </span>
                                <span style={{display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.85rem', color: 'var(--accent-light)', fontWeight: 600}}>
                                    Подробнее <ArrowRight size={16} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Overview;
