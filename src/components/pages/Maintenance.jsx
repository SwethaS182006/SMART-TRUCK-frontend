import React, { useState } from "react";
import Sidebar from "../Sidebar";
import "../../styles/maintenance.css";

function Maintenance() {
  const [formData, setFormData] = useState({
    brand: "",
    vehicleNo: "",
    issue: "",
    status: "Pending",
  });

  const [records, setRecords] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRecord = {
      id: Date.now(),
      ...formData,
    };

    setRecords([...records, newRecord]);

    setFormData({
      brand: "",
      vehicleNo: "",
      issue: "",
      status: "Pending",
    });
  };

  const markCompleted = (id) => {
    const updated = records.map((rec) =>
      rec.id === id ? { ...rec, status: "Completed" } : rec
    );
    setRecords(updated);
  };

  return (
    <div className="page-container">
      <Sidebar />

      <div className="maintenance-content">
        <h1>Vehicle Maintenance</h1>

        {/* FORM */}
        <form className="maintenance-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Brand Name</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Vehicle Number</label>
              <input
                type="text"
                name="vehicleNo"
                value={formData.vehicleNo}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Issue</label>
            <textarea
              name="issue"
              value={formData.issue}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Pending</option>
            </select>
          </div>

          <button className="submit-btn" type="submit">
            Add Maintenance
          </button>
        </form>

        {/* TABLE */}
        <h2>Maintenance Records</h2>

        <table className="maintenance-table">
          <thead>
            <tr>
              <th>Brand</th>
              <th>Vehicle No</th>
              <th>Issue</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {records.map((item) => (
              <tr key={item.id}>
                <td>{item.brand}</td>
                <td>{item.vehicleNo}</td>
                <td>{item.issue}</td>
                <td
                  className={
                    item.status === "Completed"
                      ? "status-completed"
                      : "status-pending"
                  }
                >
                  {item.status}
                </td>
                <td>
                  {item.status !== "Completed" ? (
                    <button
                      className="complete-btn"
                      onClick={() => markCompleted(item.id)}
                    >
                      Mark Completed
                    </button>
                  ) : (
                    <span className="done-label">✔ Done</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Maintenance;
