const API_URL = "https://e-learning-backend-6zxn.onrender.com";

// SIGNUP
export const signupUser = async (data) => {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// LOGIN
export const loginUser = async (data) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// GET COURSES
export const getCourses = async () => {
  const res = await fetch(`${API_URL}/courses`);
  return res.json();
};

// CREATE COURSE (ADMIN)
export const createCourse = async (data) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/courses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// ENROLL COURSE (USER)
export const enrollCourse = async (courseId) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/enrollments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ courseId }),
  });

  return res.json();
};

// MY COURSES
export const getMyCourses = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/enrollments/my`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};
