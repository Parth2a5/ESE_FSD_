export default function StatsBar({ analytics }) {
  return (
    <section className="stats-grid" aria-label="Employee analytics">
      <div>
        <span>Total Employees</span>
        <strong>{analytics.count}</strong>
      </div>
      <div>
        <span>Average Score</span>
        <strong>{analytics.averageScore}</strong>
      </div>
      <div>
        <span>Top Performer</span>
        <strong>{analytics.topEmployee}</strong>
      </div>
      <div>
        <span>Departments</span>
        <strong>{analytics.departments}</strong>
      </div>
    </section>
  );
}
