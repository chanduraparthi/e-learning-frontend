import { useEffect, useState } from "react";
import { getMyCourses } from "../api/api";

export default function MyCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const loadMyCourses = async () => {
      const data = await getMyCourses();
      setCourses(data);
    };

    loadMyCourses();
  }, []);

  return (
    <div>
      <h3>My Courses</h3>

      {courses.length === 0 && <p>No enrolled courses yet.</p>}

      {courses.map((item) => (
        <div
          key={item._id}
          style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}
        >
          <h4>{item.course.title}</h4>
          <p>{item.course.description}</p>
          <p>₹{item.course.price}</p>
        </div>
      ))}
    </div>
  );
}
