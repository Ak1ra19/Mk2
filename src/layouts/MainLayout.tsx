import { NavLink, Outlet } from 'react-router-dom';
import { Monitor, Menu, X } from 'lucide-react';
import { useState } from 'react';

const MainLayout = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            <nav className="navbar">
                <div className="navbar-inner">
                    <NavLink to="/" className="navbar-logo">
                        <Monitor size={22} />
                        <span>OS Guide</span>
                    </NavLink>

                    <ul className="navbar-links" style={mobileOpen ? { display: 'flex', flexDirection: 'column', position: 'absolute', top: 64, left: 0, right: 0, background: 'var(--bg-primary)', padding: '16px 24px', borderBottom: '1px solid var(--border)', gap: 4 } : undefined}>
                        <li><NavLink to="/" className={({isActive}) => isActive ? 'active' : ''} onClick={() => setMobileOpen(false)}>Главная</NavLink></li>
                        <li><NavLink to="/types" className={({isActive}) => isActive ? 'active' : ''} onClick={() => setMobileOpen(false)}>Виды ОС</NavLink></li>
                        <li><NavLink to="/overview" className={({isActive}) => isActive ? 'active' : ''} onClick={() => setMobileOpen(false)}>Обзор ОС</NavLink></li>
                        <li><NavLink to="/comparison" className={({isActive}) => isActive ? 'active' : ''} onClick={() => setMobileOpen(false)}>Сравнение</NavLink></li>
                        <li><NavLink to="/history" className={({isActive}) => isActive ? 'active' : ''} onClick={() => setMobileOpen(false)}>История</NavLink></li>
                    </ul>

                    <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            <main>
                <Outlet />
            </main>

            <footer className="footer">
                <div className="container">
                    <p>Операционные системы: виды и назначение — Информационный ресурс © {new Date().getFullYear()}</p>
                </div>
            </footer>
        </>
    );
};

export default MainLayout;
