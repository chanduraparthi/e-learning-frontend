import { useEffect, useState } from "react";
import { getCourses } from "../api/api";
import CourseCard from "../components/CourseCard";
import { getUserFromToken } from "../utils/auth";

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const user = getUserFromToken();

  useEffect(() => {
    getCourses().then(setCourses);
  }, []);

return (
  <div className="grid">
    {courses.map(course => (
      <CourseCard key={course._id} course={course}>
        {user?.role === "user" && (
          <button>Enroll</button>
        )}
      </CourseCard>
    ))}
  </div>
);

}
