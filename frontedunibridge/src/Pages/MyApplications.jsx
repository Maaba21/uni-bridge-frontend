import { Link, Navigate } from "react-router-dom";
import StatusBadge from "../Components/StatusBadge";

function MyApplications({ user, applications }) {
  if (!user || user.role !== "student") return <Navigate to="/login" />;
  const mine = applications.filter((a) => a.studentId === user.id);

  return (
    <main className="container">
      <h1>My applications</h1>
      {mine.length === 0 ? (
        <div className="empty">You have not applied yet. <Link to="/internships">Browse internships</Link></div>
      ) : (
        <table className="table">
          <thead><tr><th>Internship</th><th>Company</th><th>CV</th><th>Status</th></tr></thead>
          <tbody>
            {mine.map((a) => (
              <tr key={a.id}>
                <td>{a.title}</td><td>{a.company}</td><td>{a.cvName}</td>
                <td><StatusBadge status={a.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
export default MyApplications;