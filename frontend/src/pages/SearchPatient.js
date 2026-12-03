
function SearchPatient({ onSelectPatient }) {

    // Patients and visits retrieved from Django
    const [patients, setPatients] = React.useState([]);
    const [visits, setVisits] = React.useState([]);

    const [filters, setFilters] = React.useState({});
    const [newFilter, setNewFilter] = React.useState("");
    const [results, setResults] = React.useState([]);

    const [hasSearched, setHasSearched] = React.useState(false);
    const [showSuggestions, setShowSuggestions] = React.useState(false);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState("");

    const availableFilters = [
        { key: "name", label: "Patient Name" },
        { key: "id", label: "Patient ID" },
        { key: "age", label: "Age" },
        { key: "visitDate", label: "Date of Visit" }
    ];

    // Load real patient and visit records when page opens
    React.useEffect(() => {

        async function loadData() {
            try {
                setLoading(true);
                setError("");

                const [patientData, visitData] = await Promise.all([
                    window.patientService.getPatients(),
                    window.patientService.getVisits()
                ]);

                setPatients(patientData);
                setVisits(visitData);

            } catch (err) {
                console.error("Loading error:", err);
                setError("Unable to load patient records. Please check the backend server.");

            } finally {
                setLoading(false);
            }
        }

        loadData();

    }, []);

    // Calculate age from date of birth
    function calculateAge(dateOfBirth) {

        if (!dateOfBirth) return "—";

        const birthDate = new Date(dateOfBirth + "T00:00:00");
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();

        const monthDifference = today.getMonth() - birthDate.getMonth();

        if (
            monthDifference < 0 ||
            (monthDifference === 0 && today.getDate() < birthDate.getDate())
        ) {
            age--;
        }

        return age;
    }

    // Get the most recent visit belonging to a patient
    function getLatestVisit(patientId) {

        return visits
            .filter(visit => Number(visit.patient) === Number(patientId))
            .sort(
                (a, b) =>
                    new Date(b.visit_date) - new Date(a.visit_date)
            )[0];
    }

    // Convert backend records into the format used by our UI
    function formatPatient(patient) {

        const latestVisit = getLatestVisit(patient.id);

        return {
            id: patient.id,
            patientId: patient.patient_id,
            name: patient.full_name,
            age: calculateAge(patient.date_of_birth),
            gender: patient.gender,
            phone: patient.phone,
            dateOfBirth: patient.date_of_birth,
            address: patient.address,

            visitDate: latestVisit
                ? latestVisit.visit_date.slice(0, 10)
                : "No visits yet",

            problem: latestVisit
                ? latestVisit.chief_complaint || latestVisit.diagnosis || "Not specified"
                : "No visit recorded",

            status: latestVisit
                ? latestVisit.status
                : "No visit",

            room: latestVisit
                ? latestVisit.room || "Not assigned"
                : "Not applicable",

            doctor: latestVisit
                ? latestVisit.assigned_doctor || "Not assigned"
                : "Not assigned",

            visitType: latestVisit
                ? latestVisit.visit_type
                : "",

            chiefComplaint: latestVisit
                ? latestVisit.chief_complaint
                : ""
        };
    }

    // Filters that have not already been selected
    const remainingFilters = availableFilters.filter(
        filter => !Object.prototype.hasOwnProperty.call(filters, filter.key)
    );

    // Add a filter
    function handleAddFilter() {

        if (!newFilter) return;

        setFilters(previousFilters => ({
            ...previousFilters,
            [newFilter]: ""
        }));

        setNewFilter("");
        setHasSearched(false);
    }

    // Update a filter value
    function handleFilterChange(key, value) {

        setFilters(previousFilters => ({
            ...previousFilters,
            [key]: value
        }));

        if (key === "name") {
            setShowSuggestions(value.trim().length > 0);
        }

        setHasSearched(false);
    }

    // Remove a filter
    function handleRemoveFilter(key) {

        setFilters(previousFilters => {
            const updatedFilters = { ...previousFilters };
            delete updatedFilters[key];
            return updatedFilters;
        });

        setHasSearched(false);
        setShowSuggestions(false);
    }

    // Name suggestions from actual database records
    const nameSuggestions = patients.filter(patient =>
        patient.full_name.toLowerCase().includes(
            (filters.name || "").toLowerCase()
        )
    );

    // Select a name suggestion
    function handleSelectName(name) {

        setFilters(previousFilters => ({
            ...previousFilters,
            name: name
        }));

        setShowSuggestions(false);
        setHasSearched(false);
    }

    // Search database using selected filters
    async function handleSearch() {

        try {
            setLoading(true);
            setError("");
            setShowSuggestions(false);

            const matchingPatients =
                await window.patientService.searchPatients(filters);

            const formattedResults = matchingPatients.map(formatPatient);

            setResults(formattedResults);
            setHasSearched(true);

        } catch (err) {
            console.error("Search error:", err);
            setError("Unable to search patient records.");

        } finally {
            setLoading(false);
        }
    }

    // Clear filters and results
    function handleClear() {

        setFilters({});
        setNewFilter("");
        setResults([]);
        setHasSearched(false);
        setShowSuggestions(false);
        setError("");
    }

    return (

        <div className="page-container">

            <Topbar
                title="Search Patient"
                subtitle="Find and review patient medical records"
            />

            <main className="page-content">

                <div className="page-introduction">
                    <div>
                        <h1>Patient Lookup</h1>
                        <p>
                            Search for patients using one or more
                            details. All search filters are optional.
                        </p>
                    </div>
                </div>

                {/* Search panel */}
                <section className="patient-search-panel">

                    <div className="search-panel-heading">
                        <div>
                            <h2>Search for a patient</h2>
                            <p>Add the details you know about the patient.</p>
                        </div>

                        <span className="search-heading-icon">⌕</span>
                    </div>

                    {/* Add filter */}
                    <div className="add-filter-row">

                        <label htmlFor="filterSelect">
                            Add search filter
                        </label>

                        <div className="filter-select-group">

                            <select
                                id="filterSelect"
                                value={newFilter}
                                onChange={event =>
                                    setNewFilter(event.target.value)
                                }
                            >
                                <option value="">Choose a field</option>

                                {remainingFilters.map(filter => (
                                    <option
                                        key={filter.key}
                                        value={filter.key}
                                    >
                                        {filter.label}
                                    </option>
                                ))}
                            </select>

                            <button
                                type="button"
                                className="add-filter-button"
                                onClick={handleAddFilter}
                                disabled={!newFilter}
                            >
                                + Add Filter
                            </button>

                        </div>
                    </div>

                    {/* Selected filters */}
                    <div className="selected-filters">

                        {Object.keys(filters).length === 0 && (
                            <p className="empty-filter-text">
                                No filters added yet. Choose a field above to begin.
                            </p>
                        )}

                        {Object.entries(filters).map(([key, value]) => {

                            const filterInfo = availableFilters.find(
                                filter => filter.key === key
                            );

                            return (
                                <div className="selected-filter" key={key}>

                                    <div className="selected-filter-heading">

                                        <label>{filterInfo.label}</label>

                                        <button
                                            type="button"
                                            className="remove-filter-button"
                                            onClick={() => handleRemoveFilter(key)}
                                            aria-label={`Remove ${filterInfo.label} filter`}
                                        >
                                            ×
                                        </button>

                                    </div>

                                    {key === "name" && (
                                        <div className="name-search-wrapper">

                                            <input
                                                type="text"
                                                placeholder="Start typing patient name..."
                                                value={value}
                                                onChange={event =>
                                                    handleFilterChange("name", event.target.value)
                                                }
                                                onFocus={() =>
                                                    setShowSuggestions(value.trim().length > 0)
                                                }
                                            />

                                            {showSuggestions && value.trim() && (
                                                <div className="name-suggestions">

                                                    {nameSuggestions.length > 0 ? (
                                                        nameSuggestions.map(patient => (
                                                            <button
                                                                type="button"
                                                                key={patient.id}
                                                                onClick={() =>
                                                                    handleSelectName(patient.full_name)
                                                                }
                                                            >
                                                                <strong>{patient.full_name}</strong>
                                                                <span>
                                                                    {patient.patient_id}
                                                                </span>
                                                            </button>
                                                        ))
                                                    ) : (
                                                        <p>No matching names found.</p>
                                                    )}

                                                </div>
                                            )}

                                        </div>
                                    )}

                                    {key === "id" && (
                                        <input
                                            type="text"
                                            placeholder="Enter generated Patient ID"
                                            value={value}
                                            onChange={event =>
                                                handleFilterChange("id", event.target.value)
                                            }
                                        />
                                    )}

                                    {key === "age" && (
                                        <input
                                            type="number"
                                            min="0"
                                            max="120"
                                            placeholder="Enter patient's age"
                                            value={value}
                                            onChange={event =>
                                                handleFilterChange("age", event.target.value)
                                            }
                                        />
                                    )}

                                    {key === "visitDate" && (
                                        <input
                                            type="date"
                                            value={value}
                                            onChange={event =>
                                                handleFilterChange("visitDate", event.target.value)
                                            }
                                        />
                                    )}

                                </div>
                            );
                        })}

                    </div>

                    {/* Search buttons */}
                    <div className="search-actions">

                        <button
                            type="button"
                            className="clear-search-button"
                            onClick={handleClear}
                        >
                            Clear Filters
                        </button>

                        <button
                            type="button"
                            className="search-submit-button"
                            onClick={handleSearch}
                            disabled={loading}
                        >
                            Search Patients →
                        </button>

                    </div>

                </section>

                {/* Search results */}
                <section className="patient-results">

                    <div className="results-heading">
                        <div>
                            <h2>Patient Records</h2>

                            <p>
                                {loading
                                    ? "Loading patient records..."
                                    : hasSearched
                                        ? `${results.length} matching patient(s) found`
                                        : "Search to view matching patient records"
                                }
                            </p>
                        </div>
                    </div>

                    {error && (
                        <div className="no-results">
                            <p>{error}</p>
                        </div>
                    )}

                    {loading && (
                        <div className="no-results">
                            <p>Please wait while records are loaded...</p>
                        </div>
                    )}

                    {!loading && hasSearched && results.length === 0 && !error && (
                        <div className="no-results">
                            <h3>No patients found</h3>
                            <p>
                                Try changing your filters or removing
                                some search conditions.
                            </p>
                        </div>
                    )}

                    {!loading && hasSearched && results.length > 0 && (
                        <div className="patient-result-list">

                            {results.map(patient => (

                                <div
                                    className="patient-result-card"
                                    key={patient.id}
                                >

                                    <div className="patient-result-main">

                                        <div className="patient-avatar">
                                            {patient.name.charAt(0)}
                                        </div>

                                        <div className="patient-result-info">

                                            <h3>{patient.name}</h3>

                                            <p>
                                                {patient.patientId} · {patient.age} years · {patient.gender}
                                            </p>

                                            <p>
                                                Last visit: {patient.visitDate}
                                            </p>

                                        </div>

                                    </div>

                                    <div className="patient-result-condition">
                                        <span>Current problem</span>
                                        <strong>{patient.problem}</strong>
                                    </div>

                                    <div className="patient-result-status">

                                        <span className={
                                            patient.status === "Admitted"
                                                ? "patient-status admitted"
                                                : patient.status === "Discharged"
                                                    ? "patient-status discharged"
                                                    : "patient-status observation"
                                        }>
                                            {patient.status}
                                        </span>

                                        <small>{patient.room}</small>

                                    </div>

                                    <button
                                        type="button"
                                        className="view-patient-button"
                                        onClick={() => onSelectPatient(patient)}
                                    >
                                        View Record →
                                    </button>

                                </div>

                            ))}

                        </div>
                    )}

                </section>

            </main>

            <Footer />

        </div>
    );
}

window.SearchPatient = SearchPatient;
