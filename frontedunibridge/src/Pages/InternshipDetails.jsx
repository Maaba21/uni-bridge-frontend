import { useState } from "react";
import { useParams, Link } from "react-router-dom";

function InternshipDetails({ internships, onApply }) {
  const { id } = useParams();
  const [cv, setCv] = useState(null);
  const internship = internships.find((i) => i.id === Number(id));

  if (!internship) {
    return <main className="container"><div className="empty">Internship not found. <Link to="/internships">Back to internships</Link></div></main>;
  }

  const handleApply = (e) => {
    e.preventDefault();
    onApply(internship, cv.name);
    setCv(null);
  };

  return (
    <main className="container">
      <Link to="/internships">Back to internships</Link>
      <div className="grid-2" style={{ marginTop: "1rem" }}>
        <article className="card">
          <div className="card-top"><h1>{internship.title}</h1><span className="tag">{internship.field}</span></div>
          <p className="company">{internship.company}</p>
          <ul className="facts"><li>{internship.location}</li><li>{internship.type}</li><li>{internship.duration}</li></ul>
          <h3>About the role</h3>
          <p className="muted">{internship.description}</p>
          {internship.requirements?.length > 0 && (
            <>
              <h3>Requirements</h3>
              <ul className="facts">{internship.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
            </>
          )}
        </article>
        <form className="card" onSubmit={handleApply}>
          <h2 style={{ margin: 0 }}>Apply now</h2>
          <label>Upload your CV (PDF)
            <input type="file" accept=".pdf" onChange={(e) => setCv(e.target.files[0])} required />
          </label>
          <button className="btn btn-primary">Send application</button>
        </form>
      </div>
    </main>
  );
}
export default InternshipDetails;