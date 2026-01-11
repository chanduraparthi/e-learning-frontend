export default function CourseCard({ course, children }) {
  return (
    <div className="card">
      <h3>{course.title}</h3>
      <p>{course.description}</p>

      <div className="card-meta">
        <span><b>₹{course.price}</b></span>
        <span>{course.difficulty}</span>
      </div>

      {/* extra buttons like Enroll / Delete */}
      {children}
    </div>
  );
}
