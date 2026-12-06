
import { useState } from "react";

function VaccinationHistory() {
  const [patientId, setPatientId] = useState("");
  const [records, setRecords] = useState([]);
  const [searched, setSearched] = useState(false);

  const fetchHistory = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:8080/api/vaccinations/patient/${patientId}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch vaccination history");
      }

      const data = await response.json();
      setRecords(data);
      setSearched(true);

    } catch (error) {
      console.error(error);
      alert("Unable to retrieve vaccination history.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-primary mb-4">Vaccination History</h2>

      <div className="card shadow-sm p-4 mb-4">
        <form onSubmit={fetchHistory}>
          <div className="mb-3">
            <label className="form-label">Patient ID</label>
            <input
              type="number"
              min="1"
              className="form-control"
              value={patientId}
              onChange={(e) => {
                setPatientId(e.target.value);
                setSearched(false);
                setRecords([]);
              }}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            View History
          </button>
        </form>
      </div>

      {searched && (
        <div className="card shadow-sm p-4">
          <h5 className="mb-3">Vaccination Records</h5>

          {records.length === 0 ? (
            <p className="text-muted">
              No vaccination records found for this patient.
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Vaccine</th>
                    <th>Dose</th>
                    <th>Vaccination Date</th>
                    <th>Batch Number</th>
                    <th>Administered By</th>
                    <th>Remarks</th>
                  </tr>
                </thead>

                <tbody>
                  {records.map((record) => (
                    <tr key={record.vaccination_id}>
                      <td>{record.vaccine_name}</td>
                      <td>{record.dose_number}</td>
                      <td>{record.vaccination_date?.substring(0, 10)}</td>
                      <td>{record.batch_number}</td>
                      <td>{record.administered_by}</td>
                      <td>{record.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default VaccinationHistory;
