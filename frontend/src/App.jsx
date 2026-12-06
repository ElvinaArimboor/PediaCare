import VaccinationHistory from "./components/VaccinationHistory";
import { useState } from "react";
import VaccineManagement from "./components/VaccineManagement";
import DoseSchedule from "./components/DoseSchedule";
import RecordVaccination from "./components/RecordVaccination";

function App() {
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="container-fluid bg-light min-vh-100 p-4">

      <div className="bg-white p-4 rounded shadow-sm mb-4">
        <h1 className="text-primary fw-bold">PediaCare</h1>
        <p className="text-muted mb-0">
          Vaccination Management System
        </p>
      </div>

      {activeSection === "dashboard" ? (
        <>
          <div className="mb-4">
            <h2>Welcome, Doctor!</h2>
            <p className="text-secondary">
              Manage patient vaccination records efficiently.
            </p>
          </div>

          <div className="row g-3">
            <div className="col-md-3">
  <div className="card shadow-sm p-3 h-100">
    <h5>Vaccination History</h5>
    <p className="text-muted">
      View a patient's previous vaccination records.
    </p>
    <button
      className="btn btn-primary"
      onClick={() => setActiveSection("history")}
    >
      Open
    </button>
  </div>
</div>

            <div className="col-md-3">
              <div className="card shadow-sm p-3 h-100">
                <h5>Vaccine Management</h5>
                <p className="text-muted">Maintain vaccine names.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => setActiveSection("vaccines")}
                >
                  Open
                </button>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm p-3 h-100">
                <h5>Dose Schedule</h5>
                <p className="text-muted">
                  Manage dose sequences and intervals.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => setActiveSection("schedules")}
                >
                  Open
                </button>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm p-3 h-100">
                <h5>Record Vaccination</h5>
                <p className="text-muted">
                  Record administered doses.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => setActiveSection("record")}
                >
                  Open
                </button>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm p-3 h-100">
                <h5>Vaccination Status</h5>
                <p className="text-muted">
                  View upcoming and overdue vaccines.
                </p>
                <button className="btn btn-primary" disabled>
                  Coming Next
                </button>
              </div>
            </div>

          </div>
        </>
      ) : (
        <>
          <button
            className="btn btn-outline-secondary mb-3"
            onClick={() => setActiveSection("dashboard")}
          >
            ← Back to Dashboard
          </button>

          {activeSection === "vaccines" && <VaccineManagement />}
          {activeSection === "schedules" && <DoseSchedule />}
          {activeSection === "record" && <RecordVaccination />}
          {activeSection === "history" && <VaccinationHistory />} 
        </>
      )}

    </div>
  );
}

export default App;
