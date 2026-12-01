
function DashboardPage() {
  return (
    <main className="page-container">
      <h1>School Management Dashboard</h1>

      <p>
        Welcome to the FrontRunners Academy administration
        dashboard.
      </p>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Applications</h3>
          <p>Manage student admissions.</p>
        </div>

        <div className="stat-card">
          <h3>Teachers</h3>
          <p>Manage school staff.</p>
        </div>

        <div className="stat-card">
          <h3>Programmes</h3>
          <p>Manage academic programmes.</p>
        </div>

        <div className="stat-card">
          <h3>Announcements</h3>
          <p>Manage school news.</p>
        </div>
      </div>
    </main>
  );
}

export default DashboardPage;
