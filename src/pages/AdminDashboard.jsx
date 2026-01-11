import CourseForm from "./CourseForm";
import CourseList from "./CourseList";

export default function AdminDashboard() {
  return (
    <div className="page">
      <div className="page-content">

        {/* HEADER */}
        <div className="card">
          <h1>Admin Dashboard</h1>
          <p>Create and manage courses</p>
        </div>

        {/* CREATE COURSE */}
        <div className="card">
          <h2>Create New Course</h2>
          <CourseForm />
        </div>

        {/* ALL COURSES */}
        <div className="card">
          <h2>All Courses</h2>
          <CourseList />
        </div>

      </div>
    </div>
  );
}
