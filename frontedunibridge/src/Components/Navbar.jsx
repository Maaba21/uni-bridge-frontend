import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const handleLogout = () => { onLogout(); navigate("/"); };

  return (
    <header className="nav">
      <Link to="/" className="brand"><span className="brand-mark" />UniBridge</Link>
      <nav className="nav-links">
        <NavLink to="/internships">Internships</NavLink>
        {user?.role === "student" && <NavLink to="/student-dashboard">Dashboard</NavLink>}
        {user?.role === "student" && <NavLink to="/my-applications">My applications</NavLink>}
        {user?.role === "company" && <NavLink to="/company-dashboard">Dashboard</NavLink>}
        {user?.role === "company" && <NavLink to="/manage-internships">Manage internships</NavLink>}
      </nav>
      <div className="nav-actions">
        {user ? (
          <>
            <span className="muted">{user.name}</span>
            <button className="btn btn-ghost" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost">Log in</Link>
            <Link to="/register" className="btn btn-primary">Create account</Link>
          </>
        )}
      </div>
    </header>
  );
}
export default Navbar;