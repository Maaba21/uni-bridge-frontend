import { useState } from "react";
import { Navigate } from "react-router-dom";

const empty = { title: "", field: "", location: "", type: "Hybrid", duration: "", description: "" };

function ManageInterneships({ user, internships, onAdd, onDelete }) {
  const [form, setForm] = useState(empty);
  if (!user || user.role !== "company") return <Navigate to="/login" />;

  const mine = internships.filter((i) => i.company === user.name);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onAdd(form); setForm(empty); };

  return (
    <main className="container">
      <h1>Manage internships</h1>
      <h2>Publish an internship</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="field" placeholder="Field" value={form.field} onChange={handleChange} required />
        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
        <input name="duration" placeholder="Duration (e.g. 3 months)" value={form.duration} onChange={handleChange} required />
        <select name="type" value={form.type} onChange={handleChange}>
          <option>On-site</option><option>Hybrid</option><option>Remote</option>
        </select>
        <textarea name="description" placeholder="Describe the role" value={form.description} onChange={handleChange} required />
        <button className="btn btn-primary">Publish</button>
      </form>

      <h2>My internships</h2>
      {mine.length === 0 && <div className="empty">Nothing published yet.</div>}
      <table className="table">
        <tbody>
          {mine.map((i) => (
            <tr key={i.id}>
              <td><strong>{i.title}</strong><br /><span className="muted">{i.location}, {i.duration}</span></td>
              <td className="right"><button className="btn btn-danger" onClick={() => onDelete(i.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
export default ManageInterneships;