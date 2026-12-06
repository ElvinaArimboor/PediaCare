
import { useState, useEffect } from "react";

function VaccineManagement() {
  const [vaccines, setVaccines] = useState([]);
  const [vaccineName, setVaccineName] = useState("");
  const [description, setDescription] = useState("");

  // Fetch existing vaccines from Spring Boot
  const fetchVaccines = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/vaccines");
      const data = await response.json();
      setVaccines(data);
    } catch (error) {
      console.error("Error fetching vaccines:", error);
    }
  };

  useEffect(() => {
    fetchVaccines();
  }, []);

  // Add a new vaccine
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/vaccines", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vaccineName: vaccineName,
          description: description,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add vaccine");
      }

      setVaccineName("");
      setDescription("");
      fetchVaccines();

      alert("Vaccine added successfully!");
    } catch (error) {
      console.error(error);
      alert("Unable to add vaccine. Check whether the backend is running.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-primary mb-4">Vaccine Management</h2>

      {/* Add Vaccine Form */}
      <div className="card shadow-sm p-4 mb-4">
        <h5 className="mb-3">Add New Vaccine</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Vaccine Name</label>
            <input
              type="text"
              className="form-control"
              value={vaccineName}
              onChange={(e) => setVaccineName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add Vaccine
          </button>
        </form>
      </div>

      {/* Vaccine List */}
      <div className="card shadow-sm p-4">
        <h5 className="mb-3">Available Vaccines</h5>

        {vaccines.length === 0 ? (
          <p className="text-muted">No vaccines found.</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Vaccine Name</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              {vaccines.map((vaccine) => (
                <tr key={vaccine.vaccine_id}>
                  <td>{vaccine.vaccine_id}</td>
                  <td>{vaccine.vaccine_name}</td>
                  <td>{vaccine.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default VaccineManagement;
