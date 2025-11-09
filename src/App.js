import React, { useState } from "react";
import "./App.css";

const initialFormData = {
  email: "",
  fullName: "",
  address: "",
  city: "",
  province: "",
  postalCode: "",
};

function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
    setFormData(initialFormData);
  };

  return (
    <div className="App">
      <h1>Lab Week 10 - Data Entry Form</h1>

      <form className="data-form" onSubmit={handleSubmit}>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Full Name:
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Address:
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          City:
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Province:
          <input
            type="text"
            name="province"
            value={formData.province}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Postal Code:
          <input
            type="text"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div className="output">
          <h2>Submitted Information</h2>
          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>
          <p>
            <strong>Full Name:</strong> {submittedData.fullName}
          </p>
          <p>
            <strong>Address:</strong> {submittedData.address}
          </p>
          <p>
            <strong>City:</strong> {submittedData.city}
          </p>
          <p>
            <strong>Province:</strong> {submittedData.province}
          </p>
          <p>
            <strong>Postal Code:</strong> {submittedData.postalCode}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
