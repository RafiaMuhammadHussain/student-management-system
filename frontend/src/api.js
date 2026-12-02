const URL = import.meta.env.VITE_API_URL;
const AUTH_URL = URL.replace("/students", "/auth");

// ---------- Session (token + user) ----------

export function getToken() {
  return localStorage.getItem("token");
}

export function getUser() {
  const saved = localStorage.getItem("user");
  return saved ? JSON.parse(saved) : null;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

function saveSession(data) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
}

// ---------- Helpers ----------

function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: "Bearer " + getToken(),
  };
}

// Reads the response. If the token is invalid, log out. If error, throw its message.
function handle(res) {
  return res.json().then((data) => {
    if (res.status === 401) {
      logout();
      window.location.reload();
    }
    if (!res.ok) {
      throw new Error(data.message || "Something went wrong");
    }
    return data;
  });
}

// ---------- Auth ----------

export function registerUser(form) {
  return fetch(AUTH_URL + "/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  })
    .then(handle)
    .then((data) => {
      saveSession(data);
      return data.user;
    });
}

export function loginUser(form) {
  return fetch(AUTH_URL + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  })
    .then(handle)
    .then((data) => {
      saveSession(data);
      return data.user;
    });
}

// ---------- Students (all send the token) ----------

export function getStudents(search) {
  return fetch(URL + "?search=" + encodeURIComponent(search), {
    headers: authHeaders(),
  })
    .then(handle)
    .then((data) => (Array.isArray(data) ? data : []));
}

export function addStudent(data) {
  return fetch(URL, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handle);
}

export function updateStudent(id, data) {
  return fetch(URL + "/" + id, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handle);
}

export function deleteStudent(id) {
  return fetch(URL + "/" + id, {
    method: "DELETE",
    headers: authHeaders(),
  }).then(handle);
}