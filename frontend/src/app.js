function App() {

    const [currentPage, setCurrentPage] = React.useState("dashboard");

    const [selectedPatient, setSelectedPatient] = React.useState(null);

    function handleNavigation(page) {
        setCurrentPage(page);
    }

    function handlePatientSelection(patient) {
        setSelectedPatient(patient);
        setCurrentPage("details");
    }

    function renderPage() {

        switch (currentPage) {

            case "dashboard":
                return (
                    <Dashboard onNavigate={handleNavigation} />
                );

            case "register":
                return <RegisterPatient />;

            case "search":
                return (
                    <SearchPatient
                        onSelectPatient={handlePatientSelection}
                    />
                );

            case "details":
                return (
                    <PatientDetails
                        patient={selectedPatient}
                    />
                );

            default:
                return (
                    <Dashboard onNavigate={handleNavigation} />
                );
        }
    }

    return (
        <div className="app-layout">

            <Sidebar
                currentPage={currentPage}
                onNavigate={handleNavigation}
            />

            {renderPage()}

        </div>
    );
}

const rootElement = document.getElementById("root");

const root = ReactDOM.createRoot(rootElement);

root.render(<App />);