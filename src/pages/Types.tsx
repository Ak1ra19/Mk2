import { osTypes } from '../data/osData';

const Types = () => {
    return (
        <section className="section">
            <div className="container">
                <h1 className="section-title">Виды операционных систем</h1>
                <p className="section-subtitle">
                    Операционные системы классифицируются по назначению, архитектуре и сфере применения. Рассмотрим основные категории.
                </p>

                <div className="grid-2">
                    {osTypes.map((type) => (
                        <div key={type.id} className="card">
                            <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16}}>
                                <span style={{fontSize: '2.2rem'}}>{type.icon}</span>
                                <h2 style={{fontSize: '1.2rem', fontWeight: 700}}>{type.title}</h2>
                            </div>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.7}}>
                                {type.details}
                            </p>
                            <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
                                {type.examples.map((ex) => (
                                    <span key={ex} className="tag">{ex}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Architecture Section */}
                <div style={{marginTop: 64}}>
                    <h2 className="section-title">Структура операционной системы</h2>
                    <p className="section-subtitle">Основные компоненты, из которых состоит любая ОС.</p>

                    <div className="grid-3">
                        <div className="card" style={{borderLeft: '3px solid var(--accent)'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>🧠 Ядро (Kernel)</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Центральная часть ОС. Управляет памятью, процессами, устройствами ввода-вывода и файловой системой. Бывает монолитным (Linux), микроядерным (QNX) и гибридным (Windows NT).
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid var(--success)'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>📂 Файловая система</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Организует хранение данных на диске. Примеры: NTFS (Windows), APFS (macOS), ext4 (Linux), FAT32 (универсальная).
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid var(--warning)'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>🖼️ Оболочка (Shell)</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Интерфейс взаимодействия с пользователем. Может быть графической (Explorer, Finder, GNOME) или текстовой (bash, PowerShell, zsh).
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid #a78bfa'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>🔌 Драйверы</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Специальные программы для связи ОС с оборудованием: видеокарты, принтеры, сетевые адаптеры, звуковые карты.
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid #f472b6'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>🔧 Системные утилиты</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Встроенные инструменты: диспетчер задач, управление дисками, настройки безопасности, средства диагностики.
                            </p>
                        </div>
                        <div className="card" style={{borderLeft: '3px solid #fb923c'}}>
                            <h3 style={{fontWeight: 700, marginBottom: 8}}>🛡️ Система безопасности</h3>
                            <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                                Разграничение прав доступа, аутентификация пользователей, шифрование данных, межсетевой экран.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Types;
