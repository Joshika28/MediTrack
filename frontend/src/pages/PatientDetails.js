
function PatientDetails() {

    return (
        <div className="page-container">

            <Topbar
                title="Patient Details"
                subtitle="View patient information"
            />

            <main className="page-content">

                <section className="welcome-section">
                    <div>
                        <h1>Patient Details</h1>
                        <p>
                            We'll display individual patient records here.
                        </p>
                    </div>
                </section>

            </main>

            <Footer />

        </div>
    );
}

window.PatientDetails = PatientDetails;
