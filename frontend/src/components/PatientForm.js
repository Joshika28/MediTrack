
function PatientForm() {

    const [formData, setFormData] = React.useState({
        fullName: "",
        phone: "",
        dateOfBirth: "",
        gender: "",
        address: "",
        visitType: "",
        chiefComplaint: ""
    });

    const [message, setMessage] = React.useState("");
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    // Handle input changes
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData(previousData => ({
            ...previousData,
            [name]: value
        }));

        setMessage("");
    }

    // Reset form fields
    function handleReset() {
        setFormData({
            fullName: "",
            phone: "",
            dateOfBirth: "",
            gender: "",
            address: "",
            visitType: "",
            chiefComplaint: ""
        });

        setMessage("");
    }

    // Submit patient registration
    async function handleSubmit(event) {

        event.preventDefault();

        if (isSubmitting) return;

        // Validate phone number
        const phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(formData.phone)) {
            setMessage("Please enter a valid 10-digit phone number.");
            return;
        }

        // Validate date of birth
        if (!formData.dateOfBirth) {
            setMessage("Please select the date of birth.");
            return;
        }

        const selectedDate = new Date(
            formData.dateOfBirth + "T00:00:00"
        );

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate > today) {
            setMessage("Date of birth cannot be in the future.");
            return;
        }

        // Validate patient name
        if (formData.fullName.trim().length < 2) {
            setMessage("Please enter a valid patient name.");
            return;
        }

        // Validate required visit details
        if (!formData.visitType || !formData.chiefComplaint.trim()) {
            setMessage("Please complete the visit information.");
            return;
        }

        setIsSubmitting(true);
        setMessage("");

        let savedPatient = null;

        try {

            // 1. Send patient information to Django
            const patientData = {
                full_name: formData.fullName.trim(),
                phone: formData.phone,
                date_of_birth: formData.dateOfBirth,
                gender: formData.gender,
                address: formData.address
            };

            savedPatient = await window.patientService.registerPatient(
                patientData
            );

            // 2. Create a visit linked to the newly created patient
            const visitData = {
                patient: savedPatient.id,
                visit_type: formData.visitType,
                chief_complaint: formData.chiefComplaint.trim()
            };

            await window.patientService.createVisit(visitData);

            // 3. Display the automatically generated Patient ID
            setMessage(
                `Patient registered successfully! Patient ID: ${savedPatient.patient_id}`
            );

            // 4. Clear form after successful registration
            setFormData({
                fullName: "",
                phone: "",
                dateOfBirth: "",
                gender: "",
                address: "",
                visitType: "",
                chiefComplaint: ""
            });

        } catch (error) {

            console.error("Registration error:", error);

            if (savedPatient) {
                setMessage(
                    `Patient ${savedPatient.patient_id} was created, but the visit could not be saved. Please check the visit details.`
                );
            } else {
                setMessage(
                    `Registration failed: ${error.message}`
                );
            }

        } finally {
            setIsSubmitting(false);
        }
    }

    return (

        <form className="patient-form" onSubmit={handleSubmit}>

            {/* Patient information */}
            <PatientInformation
                formData={formData}
                handleChange={handleChange}
            />

            {/* Visit information */}
            <VisitInformation
                formData={formData}
                handleChange={handleChange}
            />

            {/* Success or error message */}
            {message && (
                <div
                    className={
                        message.includes("successfully")
                            ? "form-message success-message"
                            : "form-message error-message"
                    }
                    role="status"
                >
                    {message}
                </div>
            )}

            {/* Form actions */}
            <div className="form-actions">

                <button
                    type="button"
                    className="cancel-button"
                    onClick={handleReset}
                    disabled={isSubmitting}
                >
                    Clear Form
                </button>

                <button
                    type="submit"
                    className="submit-button"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? "Registering..."
                        : "Register Patient"
                    }
                    {!isSubmitting && <span> →</span>}
                </button>

            </div>

        </form>
    );
}

window.PatientForm = PatientForm;
