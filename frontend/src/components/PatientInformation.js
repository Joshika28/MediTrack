
function PatientInformation({ formData, handleChange }) {

    return (
        <section className="form-section">

            <div className="form-section-heading">
                <div className="form-section-icon">01</div>

                <div>
                    <h2>Patient Information</h2>
                    <p>Enter the patient's basic personal details.</p>
                </div>
            </div>

            <div className="form-grid">

                {/* Full Name */}
                <div className="form-group">
                    <label htmlFor="fullName">
                        Full Name <span className="required">*</span>
                    </label>

                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        placeholder="Enter patient's full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        minLength="2"
                    />
                </div>

                {/* Phone Number */}
                <div className="form-group">
                    <label htmlFor="phone">
                        Phone Number <span className="required">*</span>
                    </label>

                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Enter 10-digit phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10}"
                        maxLength="10"
                        required
                    />
                </div>

                {/* Date of Birth */}
                <div className="form-group">
                    <label htmlFor="dateOfBirth">
                        Date of Birth <span className="required">*</span>
                    </label>

                    <input
                        type="date"
                        id="dateOfBirth"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        max={new Date().toISOString().split("T")[0]}
                        required
                    />
                </div>

                {/* Gender */}
                <div className="form-group">
                    <label htmlFor="gender">
                        Gender <span className="required">*</span>
                    </label>

                    <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                        <option value="Prefer not to say">
                            Prefer not to say
                        </option>
                    </select>
                </div>

                {/* Address */}
                <div className="form-group full-width">
                    <label htmlFor="address">
                        Address <span className="required">*</span>
                    </label>

                    <textarea
                        id="address"
                        name="address"
                        placeholder="Enter patient's residential address"
                        value={formData.address}
                        onChange={handleChange}
                        rows="3"
                        required
                    />
                </div>

            </div>

        </section>
    );
}

window.PatientInformation = PatientInformation;
