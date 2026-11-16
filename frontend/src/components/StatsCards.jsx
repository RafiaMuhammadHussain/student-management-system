import "./StatsCards.css";

function StatsCards({ students }) {
  let active = 0;
  let inactive = 0;

  for (let i = 0; i < students.length; i++) {
    if (students[i].status === "Active") {
      active++;
    } else {
      inactive++;
    }
  }

  return (
    <div className="stats">
      <div className="stat stat-purple">
        <h2>{students.length}</h2>
        <p>Total Students</p>
      </div>
      <div className="stat stat-green">
        <h2>{active}</h2>
        <p>Active</p>
      </div>
      <div className="stat stat-orange">
        <h2>{inactive}</h2>
        <p>Inactive</p>
      </div>
    </div>
  );
}

export default StatsCards;