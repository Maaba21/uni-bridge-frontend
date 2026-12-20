import { Link } from "react-router-dom";

// props: item = the internship, children = extra buttons
function InternshipCard({ item, children }) {
  return (
    <article className="card">
      <div className="card-top">
        <h3>{item.title}</h3>
        <span className="tag">{item.field}</span>
      </div>
      <p className="company">{item.company}</p>
      <p className="muted">{item.description}</p>
      <ul className="facts">
        <li>{item.location}</li>
        <li>{item.type}</li>
        <li>{item.duration}</li>
      </ul>
      <div className="card-actions">
        <Link to={`/internships/${item.id}`} className="btn btn-primary">View details</Link>{" "}
        {children}
      </div>
    </article>
  );
}
export default InternshipCard;