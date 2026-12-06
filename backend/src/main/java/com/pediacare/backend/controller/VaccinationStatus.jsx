
import { useState } from "react";

function VaccinationStatus() {
  const [patientId, setPatientId] = useState("");
  const [dob, setDob] = useState("");
  const [statuses, setStatuses] = useState([]);
  const [message, setMessage] = useState("");

  const fetchStatus = async () => {
    if (!patientId || !dob) {
      setMessage("Please enter Patient ID and Date of Birth.");
      setStatuses([]);
      return;
    }

    try {
      setMessage("");

      const response = await fetch(
        `http://localhost:8080/api/vaccination-status/${patientId}?dob=${dob}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch vaccination status.");
      }

      const data = await response.json();

      setStatuses(data);

      if (data.length === 0) {
        setMessage("No vaccination schedule found.");
      }

    } catch (error) {
      setMessage("Error connecting to the backend.");
      setStatuses([]);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Vaccination Status</h2>
      <p>View the vaccination status of a patient.</p>

      <div className="card p-4 mt-3">
        <div className="mb-3">
          <label className="form-label">Patient ID</label>
          <input
            type="number"
            className="form-control"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            placeholder="Enter Patient ID"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Date of Birth</label>
          <input
            type="date"
            className="form-control"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </div>

        <button
          className="btn btn-primary"
          onClick={fetchStatus}
        >
          Check Vaccination Status
        </button>
      </div>

      {message && (
        <div className="alert alert-info mt-3">
          {message}
        </div>
      )}

      {statuses.length > 0 && (
        <div className="mt-4">
          <h4>Patient Vaccination Schedule</h4>

          <div className="table-responsive">
            <table className="table table-bordered table-striped mt-3">
              <thead className="table-dark">
                <tr>
                  <th>Vaccine Name</th>
                  <th>Dose Number</th>
                  <th>Recommended Age (Months)</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {statuses.map((dose) => (
                  <tr key={dose.schedule_id}>
                    <td>{dose.vaccine_name}</td>
                    <td>{dose.dose_number}</td>
                    <td>{dose.recommended_age_months} months</td>
                    <td>{dose.dueDate}</td>
                    <td>
                      <span className={`badge ${
                        dose.status === "Completed"
                          ? "bg-success"
                          : dose.status === "Upcoming"
                          ? "bg-primary"
                          : dose.status === "Overdue"
                          ? "bg-danger"
                          : "bg-secondary"
                      }`}>
                        {dose.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default VaccinationStatus;
