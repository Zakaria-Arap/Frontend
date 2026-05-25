import { useEffect, useState } from "react";
import axios from "axios";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/events/")
      .then(res => { setEvents(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleRegister = (title) => {
    window.location.href = "/registration?event=" + encodeURIComponent(title);
  };

  return (
    <div className="page">
      <h1>Upcoming Events</h1>

      {loading && <p>Loading events...</p>}

      {!loading && events.length === 0 && (
        <p>No events scheduled yet. Check back soon!</p>
      )}

      <div className="cards">
        {events.map((event) => (
          <div className="card" key={event.id} style={{ padding: 0, overflow: "hidden" }}>
            {event.image_url ? (
              <img
                src={event.image_url}
                alt={event.title}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
            ) : (
              <div style={{ width: "100%", height: "200px", background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "3rem" }}>&#127917;</span>
              </div>
            )}
            <div style={{ padding: "1.2rem" }}>
              <h3>{event.title}</h3>
              <p style={{ color: "#2e7d32", fontWeight: 600, margin: "0.4rem 0" }}>{"📅"} {event.date}</p>
              <p style={{ color: "#888", fontSize: "0.9rem" }}>{"📍"} {event.venue}</p>
              {event.description && (
                <p style={{ marginTop: "0.75rem", color: "#555", fontSize: "0.9rem" }}>{event.description}</p>
              )}
              <button
                onClick={() => handleRegister(event.title)}
                className="btn"
                style={{ display: "block", textAlign: "center", marginTop: "1rem", width: "100%", cursor: "pointer", border: "none" }}
              >
                Register for this Event
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}