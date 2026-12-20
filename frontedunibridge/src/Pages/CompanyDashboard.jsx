import { Link, Navigate } from "react-router-dom";
import StatCard from "../Components/StatCard";
import StatusBadge from "../Components/StatusBadge";

function CompanyDashboard({ user, internships, applications, onStatus }) {
  if (!user || user.role !== "company") return <Navigate to="/login" />;

  const mine = internships.filter((i) => i.company === user.name);
  const received = applications.filter((a) => a.company === user.name);

  return (
    <main className="container">
      <h1>{user.name}</h1>
      <div className="grid-3">
        <StatCard label="Published internships" value={mine.length} />
        <StatCard label="Applications received" value={received.length} />
        <StatCard label="Waiting for a decision" value={received.filter((a) => a.status === "Pending").length} />
      </div>
      <div className="row-between"><h2>Applications</h2><Link to="/manage-internships">Manage internships</Link></div>
      {received.length === 0 && <div className="empty">No applications yet. They will appear here as students apply.</div>}
      {received.length > 0 && (
        <table className="table">
          <tbody>
            {received.map((a) => (
              <tr key={a.id + "-" + a.studentId}>
                <td><strong>{a.studentName}</strong><br /><span className="muted">{a.title}</span></td>
                <td>{a.cvName}</td>
                <td><StatusBadge status={a.status} /></td>
                <td className="right">
                  <button className="btn btn-outline" onClick={() => onStatus(a.id, a.studentId, "Accepted")}>Accept</button>{" "}
                  <button className="btn btn-danger" onClick={() => onStatus(a.id, a.studentId, "Rejected")}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
export default CompanyDashboard;