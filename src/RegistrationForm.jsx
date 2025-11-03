// src/components/RegistrationForm.jsx
import React, { useState } from "react";
import "./components/App.css";

function RegistrationForm() {
  // form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [age, setAge]             = useState("");
  const [course, setCourse]       = useState("");

  // UI/meta state
  const [errors, setErrors]       = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // simple email regex (reasonable for validation)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = () => {
    const newErrors = {};

    if (!firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }

    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!age.toString().trim()) {
      newErrors.age = "Age is required.";
    } else {
      const numAge = Number(age);
      if (Number.isNaN(numAge) || !Number.isInteger(numAge)) {
        newErrors.age = "Age must be an integer.";
      } else if (numAge < 18) {
        newErrors.age = "You must be 18 or older to register.";
      }
    }

    if (!course) {
      newErrors.course = "Please select a course.";
    }

    setErrors(newErrors);
    // valid if no keys
    return Object.keys(newErrors).length === 0;
  };

  const clearForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setAge("");
    setCourse("");
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg("");

    if (validate()) {
      // On success: show message and clear form
      setSuccessMsg(
        `Registration successful for ${firstName} ${lastName} — you registered for "${course}".`
      );
      clearForm();
    } else {
      // if validation fails, successMsg stays empty; errors state contains messages
      setSuccessMsg("");
    }
  };

  return (
    <div className="form-card">
      <h2>Course Registration</h2>

      {successMsg && <div className="success">{successMsg}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <label htmlFor="firstName">First Name *</label>
          <input
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            type="text"
            placeholder="Enter first name"
          />
          {errors.firstName && <div className="error">{errors.firstName}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="lastName">Last Name *</label>
          <input
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            type="text"
            placeholder="Enter last name"
          />
          {errors.lastName && <div className="error">{errors.lastName}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="you@example.com"
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="age">Age *</label>
          <input
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            type="number"
            min="0"
            placeholder="18"
          />
          {errors.age && <div className="error">{errors.age}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="course">Course Selection *</label>
          <select
            id="course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">-- Select a course --</option>
            <option value="Web Development Bootcamp">Web Development Bootcamp</option>
            <option value="Data Analysis with Python">Data Analysis with Python</option>
            <option value="Cloud Fundamentals">Cloud Fundamentals</option>
          </select>
          {errors.course && <div className="error">{errors.course}</div>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn">Register</button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => { clearForm(); setSuccessMsg(""); }}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegistrationForm;