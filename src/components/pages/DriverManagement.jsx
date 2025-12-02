import React, { useState } from "react";
import Sidebar from "../Sidebar";
import Header from "../Header";
import "../../styles/driver.css";
   // <<< ADD THIS CSS FILE

function DriverManagement() {
  const [drivers, setDrivers] = useState([
    { id: 1, name: "Arun Kumar", phone: "9876543210", truck: "Truck 101", status: "Active" },
    { id: 2, name: "Ramesh", phone: "9123456780", truck: "Truck 202", status: "Inactive" },
    { id: 3, name: "Suresh", phone: "9988776655", truck: "Truck 303", status: "Active" },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    truck: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addDriver = () => {
    if (!formData.name || !formData.phone || !formData.truck) {
      alert("Please fill all fields");
      return;
    }

    const newDriver = {
      id: drivers.length + 1,
      ...formData,
    };

    setDrivers([...drivers, newDriver]);
    setFormData({ name: "", phone: "", truck: "", status: "Active" });
    setShowForm(false);
  };

  return (
    <div className="driver-container">
      {/* Sidebar */}
      <div className="driver-sidebar">
        <Sidebar />
      </div>

      {/* Content */}
      <div className="driver-content">
        <Header title="Driver Management" />

        <div className="driver-page">
          <div className="driver-header">
            <h2>Driver List</h2>
            <button className="btn-add" onClick={() => setShowForm(true)}>+ Add Driver</button>
          </div>

          <div className="driver-table-container">
            <table className="driver-table">
              <thead>
                <tr>
                  <th>Driver Name</th>
                  <th>Phone</th>
                  <th>Assigned Truck</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {drivers.map((driver) => (
                  <tr key={driver.id}>
                    <td>{driver.name}</td>
                    <td>{driver.phone}</td>
                    <td>{driver.truck}</td>
                    <td>
                      <span className={`status-chip ${driver.status === "Active" ? "active" : "inactive"}`}>
                        {driver.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn-edit">Edit</button>
                      <button className="btn-delete">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Popup Form */}
      {showForm && (
        <div className="driver-modal">
          <div className="modal-card">
            <h2>Add New Driver</h2>

            <input type="text" name="name" placeholder="Driver Name"
              value={formData.name} onChange={handleChange} />

            <input type="text" name="phone" placeholder="Phone Number"
              value={formData.phone} onChange={handleChange} />

            <input type="text" name="truck" placeholder="Assigned Truck"
              value={formData.truck} onChange={handleChange} />

            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="modal-buttons">
              <button className="btn-cancel" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn-save" onClick={addDriver}>Add Driver</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DriverManagement;
