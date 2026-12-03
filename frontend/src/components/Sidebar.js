
function Sidebar({ currentPage, onNavigate }) {

    return (
        <aside className="sidebar">

            {/* Brand section */}
            <div className="sidebar-brand">
                <div className="brand-icon">M</div>

                <div>
                    <h2>MediTrack</h2>
                    <p>Patient Care System</p>
                </div>
            </div>

            {/* Navigation menu */}
            <nav className="sidebar-navigation">

                <p className="navigation-heading">
                    MAIN MENU
                </p>

                <button
                    className={`nav-item ${currentPage === "dashboard" ? "active" : ""}`}
                    onClick={() => onNavigate("dashboard")}
                >
                    <span>⌂</span>
                    Dashboard
                </button>

                <button
                    className={`nav-item ${currentPage === "register" ? "active" : ""}`}
                    onClick={() => onNavigate("register")}
                >
                    <span>＋</span>
                    Register Patient
                </button>

                <button
                    className={`nav-item ${currentPage === "search" ? "active" : ""}`}
                    onClick={() => onNavigate("search")}
                >
                    <span>⌕</span>
                    Search Patient
                </button>

            </nav>

            {/* Sidebar footer */}
            <div className="sidebar-bottom">
                <div className="user-avatar">A</div>

                <div>
                    <h4>Administrator</h4>
                    <p>Hospital Staff</p>
                </div>
            </div>

        </aside>
    );
}

window.Sidebar = Sidebar;
