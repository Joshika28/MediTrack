
const API_URL = "http://127.0.0.1:8000/api";

// Register a patient
async function registerPatient(patientData) {
    const response = await fetch(`${API_URL}/patients/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patientData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(JSON.stringify(data));
    }

    return data;
}

// Create a visit
async function createVisit(visitData) {
    const response = await fetch(`${API_URL}/visits/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(visitData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(JSON.stringify(data));
    }

    return data;
}

// Get all patients
async function getPatients() {
    const response = await fetch(`${API_URL}/patients/`);

    if (!response.ok) {
        throw new Error("Unable to fetch patients");
    }

    return await response.json();
}

// Get all visits
async function getVisits() {
    const response = await fetch(`${API_URL}/visits/`);

    if (!response.ok) {
        throw new Error("Unable to fetch visits");
    }

    return await response.json();
}

// Search using one or more filters
async function searchPatients(filters = {}) {
    const params = new URLSearchParams();

    if (filters.name) {
        params.append("name", filters.name.trim());
    }

    if (filters.id) {
        params.append("patient_id", filters.id.trim());
    }

    if (filters.age) {
        params.append("age", filters.age);
    }

    if (filters.visitDate) {
        params.append("visit_date", filters.visitDate);
    }

    const response = await fetch(
        `${API_URL}/patients/?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Unable to search patients");
    }

    return await response.json();
}

window.patientService = {
    registerPatient,
    createVisit,
    getPatients,
    getVisits,
    searchPatients
};
