export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="container py-5">
      <h2 className="fw-bold">Dashboard</h2>
      <p className="text-muted">Faqe e mbrojtur (Protected Route)</p>

      <div className="card p-4 shadow-sm">
        <div><span className="fw-bold">User:</span> {user?.name || "—"}</div>
        <div><span className="fw-bold">Email:</span> {user?.email || "—"}</div>
      </div>
    </div>
  );
}
