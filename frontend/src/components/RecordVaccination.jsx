
import { useState, useEffect } from "react";

function RecordVaccination() {
  const [schedules, setSchedules] = useState([]);

  const [patientId, setPatientId] = useState("");
  const [scheduleId, setScheduleId] = useState("");
  const [vaccinationDate, setVaccinationDate] = useState("");
  const [batchNumber, setBatchNumber] = useState("");
  const [administeredBy, setAdministeredBy] = useState("");
  const [remarks, setRemarks] = useState("");

  // Fetch available vaccine dose schedules
  const fetchSchedules = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/schedules");
      const data = await response.json();
      setSchedules(data);
    } catch (error) {
      console.error("Error fetching schedules:", error);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  // Save vaccination record
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/vaccinations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patientId: Number(patientId),
          scheduleId: Number(scheduleId),
          vaccinationDate: vaccinationDate,
          batchNumber: batchNumber,
          administeredBy: administeredBy,
          remarks: remarks,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save vaccination record");
      }

      alert("Vaccination record saved successfully!");

      setPatientId("");
      setScheduleId("");
      setVaccinationDate("");
      setBatchNumber("");
      setAdministeredBy("");
      setRemarks("");

    } catch (error) {
      console.error(error);
      alert("Unable to save vaccination record. Check the backend.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-primary mb-4">Record Vaccination</h2>

      <div className="card shadow-sm p-4">
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Patient ID</label>
            <input
              type="number"
              className="form-control"
              min="1"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Vaccine and Dose</label>
            <select
              className="form-select"
              value={scheduleId}
              onChange={(e) => setScheduleId(e.target.value)}
              required
            >
              <option value="">Select Vaccine and Dose</option>

              {schedules.map((schedule) => (
                <option
                  key={schedule.schedule_id}
                  value={schedule.schedule_id}
                >
                  {schedule.vaccine_name} - Dose {schedule.dose_number}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Vaccination Date</label>
            <input
              type="date"
              className="form-control"
              value={vaccinationDate}
              onChange={(e) => setVaccinationDate(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Batch Number</label>
            <input
              type="text"
              className="form-control"
              value={batchNumber}
              onChange={(e) => setBatchNumber(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Administered By</label>
            <input
              type="text"
              className="form-control"
              value={administeredBy}
              onChange={(e) => setAdministeredBy(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Remarks</label>
            <textarea
              className="form-control"
              rows="3"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Save Vaccination Record
          </button>

        </form>
      </div>
    </div>
  );
}

export default RecordVaccination;
