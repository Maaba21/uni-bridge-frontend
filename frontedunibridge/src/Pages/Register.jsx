import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register({ onRegister }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ role: "student", name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const created = onRegister(form);
    if (!created) return setError("This email is already registered. Try logging in.");
    navigate(form.role === "student" ? "/student-dashboard" : "/company-dashboard");
  };

  return (
    <main className="auth">
      <aside className="auth-side">
        <h2>One platform, both sides of the internship</h2>
        <p>Students find and apply. Companies publish and decide.</p>
      </aside>
      <section className="auth-form">
        <form onSubmit={handleSubmit}>
          <h1>Create account</h1>
          {error && <div className="alert">{error}</div>}
          <div className="switch">
            {["student", "company"].map((r) => (
              <button type="button" key={r} className={form.role === r ? "on" : ""} onClick={() => setForm({ ...form, role: r })}>
                {r === "student" ? "Student" : "Company"}
              </button>
            ))}
          </div>
          <label>{form.role === "student" ? "Full name" : "Company name"}
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
          <label>Password<input name="password" type="password" value={form.password} onChange={handleChange} required /></label>
          <button className="btn btn-primary btn-block">Create account</button>
          <p className="muted center" style={{ marginTop: "1rem" }}>Already registered? <Link to="/login">Log in</Link></p>
        </form>
      </section>
    </main>
  );
}
export default Register;