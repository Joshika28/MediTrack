
function VisitInformation({ formData, handleChange }) {

    return (
        <section className="form-section">

            <div className="form-section-heading">
                <div className="form-section-icon">02</div>

                <div>
                    <h2>Visit Information</h2>
                    <p>Provide details about the current hospital visit.</p>
                </div>
            </div>

            <div className="form-grid">

                {/* Visit Type */}
                <div className="form-group">
                    <label htmlFor="visitType">
                        Visit Type <span className="required">*</span>
                    </label>

                    <select
                        id="visitType"
                        name="visitType"
                        value={formData.visitType}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select visit type</option>
                        <option value="OP">OP - Outpatient</option>
                        <option value="IP">IP - Inpatient</option>
                        <option value="ER">ER - Emergency</option>
                    </select>
                </div>

                {/* Chief Complaint */}
                <div className="form-group full-width">
                    <label htmlFor="chiefComplaint">
                        Chief Complaint <span className="required">*</span>
                    </label>

                    <textarea
                        id="chiefComplaint"
                        name="chiefComplaint"
                        placeholder="Describe the patient's reason for visiting..."
                        value={formData.chiefComplaint}
                        onChange={handleChange}
                        rows="4"
                        required
                    />
                </div>

            </div>

        </section>
    );
}

window.VisitInformation = VisitInformation;
