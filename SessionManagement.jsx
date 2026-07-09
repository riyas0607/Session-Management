import { useState } from "react";
import "../styles/SessionManagement.css";

function SessionManagement() {
  const [sessions, setSessions] = useState([
    {
      id: 1,
      name: "React Basics",
      trainer: "Ajith Kumar",
      date: "2026-07-10",
      time: "10:00 AM",
      duration: "2 Hours",
      status: "Upcoming",
      description: "Introduction to React"
    },
    {
      id: 2,
      name: "JavaScript Advanced",
      trainer: "Rahul",
      date: "2026-07-09",
      time: "02:00 PM",
      duration: "90 Minutes",
      status: "Live",
      description: "Async JavaScript"
    }
  ]);

  const [form, setForm] = useState({
    name: "",
    trainer: "",
    date: "",
    time: "",
    duration: "",
    status: "Upcoming",
    description: ""
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addSession = () => {
    if (
      !form.name ||
      !form.trainer ||
      !form.date ||
      !form.time ||
      !form.duration
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editId) {
      setSessions(
        sessions.map((s) =>
          s.id === editId ? { ...form, id: editId } : s
        )
      );
      setEditId(null);
    } else {
      setSessions([
        ...sessions,
        {
          ...form,
          id: sessions.length + 1
        }
      ]);
    }

    setForm({
      name: "",
      trainer: "",
      date: "",
      time: "",
      duration: "",
      status: "Upcoming",
      description: ""
    });
  };

  const editSession = (session) => {
    setForm(session);
    setEditId(session.id);
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter((s) => s.id !== id));
  };

  const filteredSessions = sessions.filter((session) => {
    return (
      session.name.toLowerCase().includes(search.toLowerCase()) &&
      (statusFilter === "All" || session.status === statusFilter) &&
      (dateFilter === "" || session.date === dateFilter)
    );
  });

  return (
    <div className="container">
      <h1>Session Management</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Session"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All</option>
          <option>Upcoming</option>
          <option>Live</option>
          <option>Completed</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
      </div>

      <div className="cards">
        {filteredSessions.map((session) => (
          <div className="card" key={session.id}>
            <h3>{session.name}</h3>

            <p><strong>ID:</strong> {session.id}</p>
            <p><strong>Trainer:</strong> {session.trainer}</p>
            <p><strong>Date:</strong> {session.date}</p>
            <p><strong>Time:</strong> {session.time}</p>
            <p><strong>Duration:</strong> {session.duration}</p>
            <p><strong>Status:</strong> {session.status}</p>

            <div className="buttons">
              <button
                className="join"
                onClick={() => alert("Joining Session...")}
              >
                Join
              </button>

              <button
                className="edit"
                onClick={() => editSession(session)}
              >
                Edit
              </button>

              <button
                className="delete"
                onClick={() => deleteSession(session.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="form">
        <h2>{editId ? "Edit Session" : "Add New Session"}</h2>

        <input
          type="text"
          name="name"
          placeholder="Session Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="trainer"
          placeholder="Trainer Name"
          value={form.trainer}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          type="text"
          name="time"
          placeholder="Time"
          value={form.time}
          onChange={handleChange}
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration"
          value={form.duration}
          onChange={handleChange}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option>Upcoming</option>
          <option>Live</option>
          <option>Completed</option>
        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <button className="save" onClick={addSession}>
          {editId ? "Update Session" : "Add Session"}
        </button>
      </div>
    </div>
  );
}

export default SessionManagement;