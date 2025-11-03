// src/App.jsx
import React from "react";
import RegistrationForm from "../RegistrationForm";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Course Registration System</h1>
        <p>Register for our popular short courses — fast and secure.</p>
      </header>

      <main>
        <RegistrationForm />
        <section className="learn-note">
          <h3>Note</h3>
          <p>
            Complete the form and press <strong>Register</strong>. Errors will display in red;
            a green success message appears on valid submissions.
          </p>
        </section>
      </main>

      <footer className="footer">
        <small>© {new Date().getFullYear()} Course Registration</small>
      </footer>
    </div>
  );
}

export default App;