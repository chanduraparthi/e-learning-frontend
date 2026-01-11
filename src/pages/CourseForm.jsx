import { useState } from "react";
import { createCourse } from "../api/api";

export default function CourseForm({ onCreated }) {
  const [course, setCourse] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    difficulty: "Beginner",
  });

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createCourse(course);
      alert("Course created successfully");

      // reset form
      setCourse({
        title: "",
        description: "",
        price: "",
        category: "",
        difficulty: "Beginner",
      });

      if (onCreated) onCreated();
    } catch (error) {
      alert("Failed to create course");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={course.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={course.description}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={course.price}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={course.category}
        onChange={handleChange}
        required
      />

      <select
        name="difficulty"
        value={course.difficulty}
        onChange={handleChange}
      >
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

      <button type="submit">Create Course</button>
    </form>
  );
}
