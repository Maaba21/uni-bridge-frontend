import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login({ users, onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = users.find((u) => u.email === form.email.trim() && u.password === form.password);
    if (!found) return setError("Email or password is incorrect. Check both and try again.");
    onLogin(found);
    navigate(found.role === "company" ? "/company-dashboard" : "/student-dashboard");
  };

  return (
    <main className="auth">
      <aside className="auth-side">
        <h2>Welcome back to UniBridge</h2>
        <p>Pick up your applications where you left them, or review new candidates for your openings.</p>
        <div className="auth-quote">Over a thousand students need a first placement every year. Be the first company they find.</div>
      </aside>
      <section className="auth-form">
        <form onSubmit={handleSubmit}>
          <h1>Log in</h1>
          <p className="muted">Use your university or company email.</p>
          {error && <div className="alert">{error}</div>}
          <label>Email
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
          </label>
          <label>Password
            <div className="pw">
              <input name="password" type={show ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Your password" required />
              <button type="button" className="link" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
            </div>
          </label>
          <button className="btn btn-primary btn-block" type="submit">Log in</button>
          <div className="demo">
            <span className="muted">Demo accounts (password 1234)</span>
            <div className="row">
              <button type="button" className="btn btn-outline" onClick={() => setForm({ email: "student@uni.com", password: "1234" })}>Student</button>
              <button type="button" className="btn btn-outline" onClick={() => setForm({ email: "company@cedar.com", password: "1234" })}>Company</button>
            </div>
          </div>
          <p className="muted center">No account yet? <Link to="/register">Create one</Link></p>
        </form>
      </section>
    </main>
  );
}
export default Login;