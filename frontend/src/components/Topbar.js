
function Topbar({ title, subtitle }) {

    return (
        <header className="topbar">

            <div className="topbar-heading">
                <h2>{title}</h2>
                <p>{subtitle}</p>
            </div>

            <div className="topbar-right">

                <div className="system-status">
                    <span className="status-dot"></span>
                    System Online
                </div>

                <div className="topbar-avatar">
                    A
                </div>

            </div>

        </header>
    );
}

window.Topbar = Topbar;
