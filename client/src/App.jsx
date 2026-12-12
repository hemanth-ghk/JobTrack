import { useEffect, useMemo, useState } from "react";

const emptyForm = {
  companyName: "",
  jobRole: "",
  applicationDate: new Date().toISOString().slice(0, 10),
  status: "Applied",
  notes: "",
  applicationLink: ""
};

const statuses = ["Applied", "Interview", "Offer", "Rejected", "Withdrawn"];

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadApplications() {
    try {
      setLoading(true);
      const response = await fetch("/api/applications");
      if (!response.ok) throw new Error("Could not load applications.");
      setApplications(await response.json());
      setError("");
    } catch {
      setError("Unable to connect to the server. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadApplications();
  }, []);

  const stats = useMemo(() => ({
    total: applications.length,
    interviews: applications.filter(a => a.status === "Interview").length,
    offers: applications.filter(a => a.status === "Offer").length,
    rejected: applications.filter(a => a.status === "Rejected").length
  }), [applications]);

  const filtered = applications.filter(a => {
    const matchesSearch =
      `${a.companyName} ${a.jobRole}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filter === "All" || a.status === filter;
    return matchesSearch && matchesStatus;
  });

  function openNewForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function openEditForm(application) {
    setForm({
      companyName: application.companyName,
      jobRole: application.jobRole,
      applicationDate: application.applicationDate?.slice(0, 10) || "",
      status: application.status,
      notes: application.notes || "",
      applicationLink: application.applicationLink || ""
    });
    setEditingId(application._id);
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(
        editingId ? `/api/applications/${editingId}` : "/api/applications",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to save application.");

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadApplications();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteApplication(id) {
    if (!window.confirm("Delete this application?")) return;

    try {
      const response = await fetch(`/api/applications/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Unable to delete application.");
      await loadApplications();
    } catch (err) {
      setError(err.message);
    }
  }

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-icon">J</span> JobTrack</div>
        <div className="side-label">WORKSPACE</div>
        <div className="side-link active"><span>▦</span> Dashboard</div>
        <div className="side-note">Keep your job search organized.</div>
        <div className="sidebar-bottom">JOB APPLICATION TRACKER<br /><span>Stay focused. Get hired.</span></div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><span className="breadcrumb">Workspace / </span>Dashboard</div>
          <div className="profile"><span className="profile-dot">J</span> My Workspace</div>
        </header>

        <section className="page-heading">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Job Applications</h1>
            <p className="subtitle">Track your opportunities and stay on top of your job search.</p>
          </div>
          <button className="primary-button" onClick={openNewForm}>＋ Add application</button>
        </section>

        {error && <div className="error-banner">{error}</div>}

        <section className="stats-grid">
          <div className="stat-card"><div className="stat-top"><span>Total applications</span><span className="stat-icon blue">▤</span></div><strong>{stats.total}</strong><small>All tracked opportunities</small></div>
          <div className="stat-card"><div className="stat-top"><span>Interviews</span><span className="stat-icon purple">◷</span></div><strong>{stats.interviews}</strong><small>Interview opportunities</small></div>
          <div className="stat-card"><div className="stat-top"><span>Offers</span><span className="stat-icon green">✓</span></div><strong>{stats.offers}</strong><small>Offers received</small></div>
          <div className="stat-card"><div className="stat-top"><span>Rejected</span><span className="stat-icon orange">↗</span></div><strong>{stats.rejected}</strong><small>Closed applications</small></div>
        </section>

        <section className="applications-panel">
          <div className="panel-heading">
            <div><h2>Your applications</h2><p>Manage and review your job opportunities.</p></div>
            <span className="count-pill">{filtered.length} records</span>
          </div>

          <div className="toolbar">
            <input
              className="search-input"
              placeholder="⌕  Search company or role..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter by status">
              <option value="All">All statuses</option>
              {statuses.map(status => <option key={status}>{status}</option>)}
            </select>
          </div>

          {loading ? <div className="empty-state">Loading applications...</div> :
            filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">▤</div>
                <h3>{applications.length ? "No matching applications" : "No applications yet"}</h3>
                <p>{applications.length ? "Try changing your search or filter." : "Add your first job application to start tracking your progress."}</p>
                {!applications.length && <button className="primary-button" onClick={openNewForm}>＋ Add your first application</button>}
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead><tr><th>COMPANY & ROLE</th><th>DATE APPLIED</th><th>STATUS</th><th>NOTES</th><th>ACTIONS</th></tr></thead>
                  <tbody>
                    {filtered.map(application => (
                      <tr key={application._id}>
                        <td><div className="company-cell"><span className="company-avatar">{application.companyName?.charAt(0).toUpperCase()}</span><div><strong>{application.companyName}</strong><small>{application.jobRole}</small></div></div></td>
                        <td>{application.applicationDate ? new Date(application.applicationDate).toLocaleDateString() : "—"}</td>
                        <td><span className={`status-badge ${application.status.toLowerCase()}`}>{application.status}</span></td>
                        <td className="notes-cell">{application.notes || "—"}</td>
                        <td><div className="actions">
                          {application.applicationLink && <a href={application.applicationLink} target="_blank" rel="noreferrer" title="Open job link">↗</a>}
                          <button onClick={() => openEditForm(application)} title="Edit">✎</button>
                          <button className="delete-button" onClick={() => deleteApplication(application._id)} title="Delete">×</button>
                        </div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
        </section>

        <footer className="footer">JobTrack <span>•</span> Built to organize your next opportunity.</footer>
      </main>

      {showForm && (
        <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setShowForm(false)}>
          <form className="application-form" onSubmit={handleSubmit}>
            <div className="form-heading"><div><p className="eyebrow">APPLICATION DETAILS</p><h2>{editingId ? "Edit application" : "Add application"}</h2></div><button type="button" className="close-button" onClick={() => setShowForm(false)}>×</button></div>
            <label>Company name<input name="companyName" value={form.companyName} onChange={updateField} placeholder="e.g. Google" required /></label>
            <label>Job role<input name="jobRole" value={form.jobRole} onChange={updateField} placeholder="e.g. Software Developer" required /></label>
            <div className="form-row">
              <label>Application date<input type="date" name="applicationDate" value={form.applicationDate} onChange={updateField} required /></label>
              <label>Status<select name="status" value={form.status} onChange={updateField}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
            </div>
            <label>Application link <span className="optional">(optional)</span><input type="url" name="applicationLink" value={form.applicationLink} onChange={updateField} placeholder="https://..." /></label>
            <label>Notes <span className="optional">(optional)</span><textarea name="notes" value={form.notes} onChange={updateField} placeholder="Add any useful details..." rows="3" /></label>
            <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button" type="submit">{editingId ? "Save changes" : "Add application"}</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
