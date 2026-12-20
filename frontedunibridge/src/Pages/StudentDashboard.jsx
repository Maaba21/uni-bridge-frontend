import { Link, Navigate } from "react-router-dom";
import StatCard from "../Components/StatCard";
import StatusBadge from "../Components/StatusBadge";

function StudentDashboard({ user, applications }) {
  if (!user || user.role !== "student") return <Navigate to="/login" />;

  const mine = applications.filter((a) => a.studentId === user.id);
  const count = (s) => mine.filter((a) => a.status === s).length;

  return (
    <main className="container">
      <h1>Hello, {user.name}</h1>
      <p className="muted">{user.major || "Student"}</p>
      <div className="grid-3">
        <StatCard label="Pending" value={count("Pending")} />
        <StatCard label="Accepted" value={count("Accepted")} />
        <StatCard label="Rejected" value={count("Rejected")} />
      </div>
      <div className="row-between"><h2>Recent applications</h2><Link to="/my-applications">See all</Link></div>
      {mine.length === 0 && <div className="empty">No applications yet. <Link to="/internships">Browse internships</Link></div>}
      {mine.slice(-3).map((a) => (
        <div key={a.id} className="mini" style={{ color: "inherit" }}>
          <div><strong>{a.title}</strong><span className="muted">{a.company}</span></div>
          <StatusBadge status={a.status} />
        </div>
      ))}
    </main>
  );
}
export default StudentDashboard;