const URL = import.meta.env.VITE_API_URL;

// Get all students. Always returns an array, so the page never crashes.
export function getStudents(search) {
  return fetch(URL + "?search=" + encodeURIComponent(search))
    .then((res) => res.json())
    .then((data) => (Array.isArray(data) ? data : []));
}

// Add a new student
export function addStudent(data) {
  return fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((res) => res.json());
}

// Update a student
export function updateStudent(id, data) {
  return fetch(URL + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((res) => res.json());
}

// Delete a student
export function deleteStudent(id) {
  return fetch(URL + "/" + id, {
    method: "DELETE",
  }).then((res) => res.json());
}