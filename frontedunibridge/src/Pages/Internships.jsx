import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import InternshipCard from "../Components/InternshipCard";

function Internships({ internships }) {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("q") || "");
  const [field, setField] = useState("All");

  const fields = ["All", ...new Set(internships.map((i) => i.field))];
  const results = internships.filter(
    (i) =>
      (field === "All" || i.field === field) &&
      (i.title + i.company + i.location + i.field).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="container">
      <h1>Internships</h1>
      <div className="filters">
        <input placeholder="Search by title, company or city" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={field} onChange={(e) => setField(e.target.value)}>
          {fields.map((f) => <option key={f}>{f}</option>)}
        </select>
      </div>
      <p className="muted">{results.length} internships found</p>
      {results.length === 0 && <div className="empty">No internship matches your search.</div>}
      <div className="grid-2">
        {results.map((i) => (
          <InternshipCard key={i.id} item={i} />
        ))}
      </div>
    </main>
  );
}
export default Internships;