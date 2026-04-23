import './Navbar.css'

function Navbar({ page, setPage, claimCount }) {
    return (
        <nav className="navbar" role="navigation" aria-label="Main navigation">
            <button className="navbar-brand" onClick={() => setPage('landing')}>
                <span className="brand-icon" aria-hidden="true">🔥</span>
                <span className="brand-text">FireGuard</span>
            </button>
            <div className="navbar-links">
                <button
                    className={`nav-link ${page === 'landing' ? 'active' : ''}`}
                    onClick={() => setPage('landing')}
                >
                    Home
                </button>
                <button
                    className={`nav-link ${page === 'claim' ? 'active' : ''}`}
                    onClick={() => setPage('claim')}
                >
                    File Claim
                </button>
                <button
                    className={`nav-link ${page === 'dashboard' ? 'active' : ''}`}
                    onClick={() => setPage('dashboard')}
                >
                    Dashboard
                    {claimCount > 0 && <span className="badge">{claimCount}</span>}
                </button>
            </div>
        </nav>
    )
}

export default Navbar
