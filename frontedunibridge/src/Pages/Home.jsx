import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InternshipCard from "../Components/InternshipCard";

const steps = [
  { title: "Create your profile", text: "Tell companies what you study and what you are looking for." },
  { title: "Apply with your CV", text: "Pick an internship and send your application in one step." },
  { title: "Follow your status", text: "See when a company accepts or rejects your application." },
];
const quotes = [
  { name: "Rami K.", role: "Computer Science, year 3", text: "I applied to three internships in one evening and tracked every answer from my dashboard." },
  { name: "Cedar Tech", role: "Software company", text: "We publish a role, review CVs in one list, and reply to candidates the same day." },
  { name: "Maya S.", role: "Business, year 4", text: "Filtering by field showed me companies I did not know were hiring interns." },
];
const palette = ["#1f5eff", "#12a37f", "#e8a21a", "#d6454b"];

function Home({ internships }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const fields = [...new Set(internships.map((i) => i.field))];
  const stats = [
    { value: internships.length, label: "Open internships" },
    { value: new Set(internships.map((i) => i.company)).size, label: "Hiring companies" },
    { value: fields.length, label: "Fields covered" },
    { value: new Set(internships.map((i) => i.location)).size, label: "Locations" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/internships?q=${encodeURIComponent(query)}`);
  };

  return (
    <main>
      <section className="hero2">
        <div className="hero2-in">
          <div className="hero-text">
            <span className="pill">Internships for university students</span>
            <h1>Your first real experience starts here.</h1>
            <p>UniBridge connects students with companies that offer internships, and keeps every application in one place.</p>
            <form className="searchbar" onSubmit={handleSearch}>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Job title, company or city" />
              <button className="btn btn-primary">Search</button>
            </form>
          </div>
          <div className="stack">
            {internships.slice(0, 3).map((i, index) => (
              <div key={i.id} className="float-card" style={{ marginLeft: index * 28 }}>
                <span className="avatar" style={{ background: palette[index] }}>{i.company[0]}</span>
                <div><strong>{i.title}</strong><span className="muted">{i.company}, {i.location}</span></div>
                <span className="tag">{i.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="statbar">
        {stats.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
      </section>

      <section className="container">
        <h2>Browse by field</h2>
        <div className="chips">
          {fields.map((f, index) => (
            <Link key={f} to={`/internships?q=${f}`} className="chip" style={{ borderColor: palette[index % 4] }}>
              <span className="dot" style={{ background: palette[index % 4] }} />{f}
              <small>{internships.filter((x) => x.field === f).length}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="container">
        <h2>How it works</h2>
        <div className="grid-3">
          {steps.map((s, index) => (
            <div key={s.title} className="step"><span className="num">{index + 1}</span><h3>{s.title}</h3><p className="muted">{s.text}</p></div>
          ))}
        </div>
      </section>

      <section className="container">
        <h2>Latest internships</h2>
        <div className="grid-2">
          {internships.slice(0, 4).map((i) => <InternshipCard key={i.id} item={i} />)}
        </div>
      </section>

      <section className="band">
        <div><h2>Hiring interns this semester?</h2><p>Publish a role in two minutes and review applications from one dashboard.</p></div>
        <Link to="/register" className="btn btn-amber btn-lg">Register your company</Link>
      </section>

      <section className="container">
        <h2>What people say</h2>
        <div className="grid-3">
          {quotes.map((q, index) => (
            <figure key={q.name} className="quote">
              <blockquote>{q.text}</blockquote>
              <figcaption><span className="avatar" style={{ background: palette[index] }}>{q.name[0]}</span>
                <div><strong>{q.name}</strong><span className="muted">{q.role}</span></div></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
export default Home;