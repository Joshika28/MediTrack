
function Dashboard({ onNavigate }) {

    return (
        <div className="page-container">

            <Topbar
                title="Dashboard"
                subtitle="Overview of patient care and hospital activities"
            />

            <main className="page-content">

                {/* Welcome section */}
                <section className="welcome-section">

                    <div>
                        <p className="welcome-label">WELCOME BACK</p>

                        <h1>Welcome to MediTrack</h1>

                        <p>
                            Manage patient information and healthcare
                            activities from one place.
                        </p>
                    </div>

                    <div className="welcome-icon">
                        ✚
                    </div>

                </section>

                

                {/* Quick actions */}
                <section className="quick-actions">

                    <div className="section-heading">
                        <h2>Quick Actions</h2>
                        <p>Choose an activity to get started.</p>
                    </div>

                    <div className="action-grid">

                        <button
                            className="action-card"
                            onClick={() => onNavigate("register")}
                        >
                            <div className="action-icon">＋</div>

                            <h3>Register Patient</h3>

                            <p>
                                Add a new patient and record
                                their basic information.
                            </p>

                            <span>Register now →</span>
                        </button>

                        <button
                            className="action-card"
                            onClick={() => onNavigate("search")}
                        >
                            <div className="action-icon">⌕</div>

                            <h3>Search Patient</h3>

                            <p>
                                Find existing patient records
                                using their details.
                            </p>

                            <span>Search records →</span>
                        </button>

                    </div>

                </section>

            </main>

            <Footer />

        </div>
    );
}

window.Dashboard = Dashboard;
