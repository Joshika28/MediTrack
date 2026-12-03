
function RegisterPatient() {

    return (

        <div className="page-container">

            <Topbar
                title="Register Patient"
                subtitle="Add a new patient to MediTrack"
            />

            <main className="page-content">

                {/* Page introduction */}
                <div className="page-introduction">

                    <div>
                        <h1>Patient Registration</h1>

                        <p>
                            Enter the patient's personal and visit
                            information to create a new record.
                        </p>
                    </div>

                    <div className="registration-badge">
                        <span>●</span> New Registration
                    </div>

                </div>

                {/* Registration form */}
                <PatientForm />

            </main>

            <Footer />

        </div>

    );
}

window.RegisterPatient = RegisterPatient;
