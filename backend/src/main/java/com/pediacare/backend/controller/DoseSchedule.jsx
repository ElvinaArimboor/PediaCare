
import { useState, useEffect } from "react";

function DoseSchedule() {
  const [vaccines, setVaccines] = useState([]);
  const [schedules, setSchedules] = useState([]);

  const [vaccineId, setVaccineId] = useState("");
  const [doseNumber, setDoseNumber] = useState("");
  const [recommendedAgeMonths, setRecommendedAgeMonths] = useState("");

  // Fetch vaccines for the dropdown
  const fetchVaccines = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/vaccines");
      const data = await response.json();
      setVaccines(data);
    } catch (error) {
      console.error("Error fetching vaccines:", error);
    }
  };

  // Fetch existing dose schedules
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
    fetchVaccines();
    fetchSchedules();
  }, []);

  // Add a dose schedule
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/schedules", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vaccineId: Number(vaccineId),
          doseNumber: Number(doseNumber),
          recommendedAgeMonths: Number(recommendedAgeMonths),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add schedule");
      }

      setVaccineId("");
      setDoseNumber("");
      setRecommendedAgeMonths("");

      fetchSchedules();

      alert("Dose schedule added successfully!");
    } catch (error) {
      console.error(error);
      alert("Unable to add schedule. Check the backend.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-primary mb-4">Dose Schedule Management</h2>

      <div className="card shadow-sm p-4 mb-4">
        <h5 className="mb-3">Add Dose Schedule</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Select Vaccine</label>
            <select
              className="form-select"
              value={vaccineId}
              onChange={(e) => setVaccineId(e.target.value)}
              required
            >
              <option value="">Choose Vaccine</option>

              {vaccines.map((vaccine) => (
                <option
                  key={vaccine.vaccine_id}
                  value={vaccine.vaccine_id}
                >
                  {vaccine.vaccine_name}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Dose Number</label>
            <input
              type="number"
              className="form-control"
              min="1"
              value={doseNumber}
              onChange={(e) => setDoseNumber(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Recommended Age (in Months)
            </label>
            <input
              type="number"
              className="form-control"
              min="0"
              value={recommendedAgeMonths}
              onChange={(e) => setRecommendedAgeMonths(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add Schedule
          </button>
        </form>
      </div>

      <div className="card shadow-sm p-4">
        <h5 className="mb-3">Existing Dose Schedules</h5>

        {schedules.length === 0 ? (
          <p className="text-muted">No schedules found.</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>Schedule ID</th>
                <th>Vaccine</th>
                <th>Dose Number</th>
                <th>Recommended Age (Months)</th>
              </tr>
            </thead>

            <tbody>
              {schedules.map((schedule) => (
                <tr key={schedule.schedule_id}>
                  <td>{schedule.schedule_id}</td>
                  <td>{schedule.vaccine_name}</td>
                  <td>{schedule.dose_number}</td>
                  <td>{schedule.recommended_age_months}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default DoseSchedule;
