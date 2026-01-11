import CourseList from "./CourseList";
import MyCourses from "./MyCourses";

export default function Dashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>User Dashboard</h1>

      <h2>All Courses</h2>
      <CourseList />

      <hr style={{ margin: "40px 0" }} />

      <h2>My Courses</h2>
      <MyCourses />
    </div>
  );
}
