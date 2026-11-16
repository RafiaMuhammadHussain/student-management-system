import "./Navbar.css";

function Navbar({ search, setSearch, onAddClick }) {
  return (
    <div className="navbar">
      <div className="nav-brand">
        <div className="nav-logo">S</div>
        <div>
          <h1>Studently</h1>
          <p>Student management dashboard</p>
        </div>
      </div>

      <input
        className="nav-search"
        type="text"
        placeholder="Search by name, email, phone, course or status..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="nav-add" onClick={onAddClick}>
        + Add Student
      </button>
    </div>
  );
}

export default Navbar;