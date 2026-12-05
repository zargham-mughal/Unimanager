import { NavLink } from 'react-router-dom';
import './Home.css';

function Home() {
    return (
        <div className="home-layout">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <h2 className="sidebar-logo">UniManager</h2>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/home" className="nav-link">Dashboard</NavLink>
                    <NavLink to="/universities" className="nav-link">Universities</NavLink>
                    <NavLink to="/courses" className="nav-link">Courses</NavLink>
                    <NavLink to="/students" className="nav-link">Students</NavLink>
                    <NavLink to="/" className="nav-link">Logout</NavLink>
                </nav>
            </aside>

            <div className="content-area">
                <header className="top-banner">
                    <h1>University Management System</h1>
                </header>

                <div className="page-header">
                    <h2>Dashboard</h2>
                </div>

                <main className="main-content">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <span className="stat-label">Total Universities</span>
                            <span className="stat-value">04</span>
                        </div>

                        <div className="stat-card">
                            <span className="stat-label">Total Courses</span>
                            <span className="stat-value">08</span>
                        </div>

                        <div className="stat-card">
                            <span className="stat-label">Total Students</span>
                            <span className="stat-value">07</span>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Home;