import "./StudentCard.css";

function StudentCard({ student, onEdit, onDelete }) {
  const initial = student.name.charAt(0).toUpperCase();
  const date = new Date(student.createdAt).toLocaleDateString();

  return (
    <div className="card">
      <div className="card-top">
        <div className="card-avatar">{initial}</div>
        <span
          className={
            student.status === "Active"
              ? "badge badge-active"
              : "badge badge-inactive"
          }
        >
          {student.status}
        </span>
      </div>

      <h3 className="card-name">{student.name}</h3>
      <span className="card-course">{student.course}</span>

      <div className="card-info">
        <p>📧 {student.email}</p>
        <p>📞 {student.phone}</p>
        <p>📅 Joined {date}</p>
      </div>

      <div className="card-actions">
        <button className="btn-edit" onClick={() => onEdit(student)}>
          Edit
        </button>
        <button className="btn-delete" onClick={() => onDelete(student._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default StudentCard;