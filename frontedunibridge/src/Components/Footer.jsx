import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-in">
        <div>
          <div className="brand"><span className="brand-mark" />UniBridge</div>
          <p className="muted">The bridge between university and the first real job.</p>
        </div>
        <div className="footer-col"><strong>Students</strong><Link to="/internships">Browse internships</Link><Link to="/register">Create account</Link></div>
        <div className="footer-col"><strong>Companies</strong><Link to="/manage-internships">Publish an internship</Link><Link to="/login">Log in</Link></div>
      </div>
      <div className="footer-end">UniBridge. Internship and career platform.</div>
    </footer>
  );
}
export default Footer;