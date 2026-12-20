import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import initialInternships from "./data/internships";
import initialUsers from "./data/users";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Internships from "./Pages/Internships";
import InternshipDetails from "./Pages/InternshipDetails";
import StudentDashboard from "./Pages/StudentDashboard";
import MyApplications from "./Pages/MyApplications";
import CompanyDashboard from "./Pages/CompanyDashboard";
import ManageInterneships from "./Pages/ManageInterneships";

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [user, setUser] = useState(null);
  const [internships, setInternships] = useState(initialInternships);
  const [applications, setApplications] = useState([]);

  // ----- auth -----
  const registerUser = (data) => {
    if (users.some((u) => u.email === data.email)) return null;
    const created = { ...data, id: Date.now() };
    setUsers([...users, created]);
    setUser(created);
    return created;
  };

  // ----- student -----
  const addApplication = (internship, cvName) => {
    if (!user || user.role !== "student") {
      alert("Please log in as a student to apply.");
      return;
    }
    const alreadyApplied = applications.some(
      (app) => app.id === internship.id && app.studentId === user.id
    );
    if (alreadyApplied) {
      alert("You have already applied for this internship!");
      return;
    }
    setApplications([
      ...applications,
      { ...internship, studentId: user.id, studentName: user.name, cvName, status: "Pending" },
    ]);
    alert("Application submitted successfully!");
  };

  // ----- company -----
  const addInternship = (data) => {
    setInternships([{ ...data, id: Date.now(), company: user.name, requirements: [] }, ...internships]);
  };
  const deleteInternship = (id) => {
    setInternships(internships.filter((i) => i.id !== id));
    setApplications(applications.filter((a) => a.id !== id));
  };
  const updateStatus = (id, studentId, status) => {
    setApplications(
      applications.map((a) => (a.id === id && a.studentId === studentId ? { ...a, status } : a))
    );
  };

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={() => setUser(null)} />

      <Routes>
        <Route path="/" element={<Home internships={internships} />} />
        <Route path="/login" element={<Login users={users} onLogin={setUser} />} />
        <Route path="/register" element={<Register onRegister={registerUser} />} />
        <Route path="/internships" element={<Internships internships={internships} />} />

        <Route
          path="/internships/:id"
          element={<InternshipDetails internships={internships} onApply={addApplication} />}
        />

        <Route
          path="/student-dashboard"
          element={<StudentDashboard user={user} applications={applications} />}
        />
        <Route
          path="/my-applications"
          element={<MyApplications user={user} applications={applications} />}
        />

        <Route
          path="/company-dashboard"
          element={<CompanyDashboard user={user} internships={internships} applications={applications} onStatus={updateStatus} />}
        />
        <Route
          path="/manage-internships"
          element={<ManageInterneships user={user} internships={internships} onAdd={addInternship} onDelete={deleteInternship} />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;