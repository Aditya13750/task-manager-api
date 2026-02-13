import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import API from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [role, setRole] = useState("");
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  // Check login + get role
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setRole(decoded.role);
    } catch (err) {
      localStorage.removeItem("token");
      navigate("/");
    }
  }, [navigate]);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const { data } = await API.get("/tasks");
      setTasks(data);
    } catch (err) {
      alert("Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
    if (role === "admin") fetchUsers();
  }, [role]);

  const fetchUsers = async () => {
    try {
      const response = await API.get("/admin/users");
      setUsers(response.data);
    } catch (err) {
      alert("Failed to fetch user data");
    }
  };

  // Add task
  const addTask = async () => {
    if (!title.trim()) {
      alert("Task title required");
      return;
    }

    try {
      await API.post("/tasks", { title });
      setTitle("");
      fetchTasks();
    } catch (err) {
      alert("Failed to add task");
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        padding: "30px",
        textAlign: "center",
        backgroundColor: "#f1f3f4",
        minHeight: "100vh"
      }}
    >
      <h2 style={{ color: "#202124" }}>Task Manager</h2>

      {/* Role */}
      <h4 style={{ color: "#5f6368" }}>Role: {role}</h4>

      {/* Logout */}
      <button
        onClick={handleLogout}
        style={{
          marginBottom: "20px",
          padding: "8px 15px",
          backgroundColor: "#d93025",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>

      {/* USER SECTION */}
      {role === "user" && (
        <>
          {/* Add Task */}
          <div
            style={{
              marginBottom: "20px",
              background: "white",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              display: "flex",
              justifyContent: "center",
              gap: "10px"
            }}
          >
            <input
              type="text"
              value={title}
              placeholder="Take a note..."
              onChange={(e) => setTitle(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                outline: "none",
                width: "60%"
              }}
            />
            <button
              onClick={addTask}
              style={{
                padding: "10px 15px",
                backgroundColor: "#1a73e8",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Add
            </button>
          </div>

          {/* Tasks */}
          {tasks.length === 0 ? (
            <p>No tasks available</p>
          ) : (
            tasks.map((task) => (
              <div
                key={task._id}
                style={{
                  background: "white",
                  padding: "15px",
                  marginBottom: "15px",
                  borderRadius: "10px",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                  maxWidth: "500px",
                  margin: "10px auto"
                }}
              >
                <p style={{ fontSize: "16px", color: "#202124" }}>
                  {task.title}
                </p>
                <button
                  onClick={() => deleteTask(task._id)}
                  style={{
                    backgroundColor: "#202124",
                    color: "white",
                    padding: "6px 12px",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </>
      )}

      {/* ADMIN SECTION */}
      {role === "admin" && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            borderRadius: "10px",
            backgroundColor: "white",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            maxWidth: "600px",
            margin: "30px auto"
          }}
        >
          <h3 style={{ color: "#1a73e8" }}>Admin Panel</h3>
          <p>You have admin privileges 🚀</p>

          <div>
            {users.length > 0 &&
              users.map((el, idx) => (
                <div
                  key={idx}
                  style={{
                    borderBottom: "1px solid #ddd",
                    padding: "10px",
                    textAlign: "left"
                  }}
                >
                  <p><strong>Name:</strong> {el.name}</p>
                  <p><strong>Email:</strong> {el.email}</p>
                  <p><strong>Role:</strong> {el.role}</p>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
