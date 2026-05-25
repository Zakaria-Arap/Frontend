import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [tab, setTab] = useState("registrations");
  const [newEvent, setNewEvent] = useState({ title: "", date: "", venue: "", description: "", image: null });
  const [newImage, setNewImage] = useState({ title: "", image: null });
  const [editEvent, setEditEvent] = useState(null);
  const [editImage, setEditImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem("admin_token");

  useEffect(() => {
    if (!token) { navigate("/admin"); return; }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [regs, evts, imgs] = await Promise.all([
        axios.get("http://127.0.0.1:8000/registrations/"),
        axios.get("http://127.0.0.1:8000/events/"),
        axios.get("http://127.0.0.1:8000/gallery/"),
      ]);
      setRegistrations(regs.data);
      setEvents(evts.data);
      setGallery(imgs.data);
    } catch {
      navigate("/admin");
    } finally {
      setLoading(false);
    }
  };

  const deleteRegistration = async (id) => {
    if (!confirm("Delete this registration?")) return;
    await axios.delete(`http://127.0.0.1:8000/registrations/${id}`);
    setRegistrations(registrations.filter(r => r.id !== id));
  };

  const deleteEvent = async (id) => {
    if (!confirm("Delete this event?")) return;
    await axios.delete(`http://127.0.0.1:8000/events/${id}`);
    setEvents(events.filter(e => e.id !== id));
  };

  const addEvent = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", newEvent.title);
      formData.append("date", newEvent.date);
      formData.append("venue", newEvent.venue);
      if (newEvent.description) formData.append("description", newEvent.description);
      if (newEvent.image) formData.append("image", newEvent.image);
      const res = await axios.post("http://127.0.0.1:8000/events/", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setEvents([...events, res.data]);
      setNewEvent({ title: "", date: "", venue: "", description: "", image: null });
      alert("Event added!");
    } catch {
      alert("Failed to add event.");
    }
  };

  const updateEvent = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", editEvent.title);
      formData.append("date", editEvent.date);
      formData.append("venue", editEvent.venue);
      if (editEvent.description) formData.append("description", editEvent.description);
      if (editEvent.image) formData.append("image", editEvent.image);
      const res = await axios.put(`http://127.0.0.1:8000/events/${editEvent.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setEvents(events.map(ev => ev.id === editEvent.id ? res.data : ev));
      setEditEvent(null);
      alert("Event updated!");
    } catch {
      alert("Failed to update event.");
    }
  };

  const addImage = async (e) => {
    e.preventDefault();
    if (!newImage.image) { alert("Please select an image."); return; }
    try {
      const formData = new FormData();
      if (newImage.title) formData.append("title", newImage.title);
      formData.append("image", newImage.image);
      const res = await axios.post("http://127.0.0.1:8000/gallery/", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setGallery([res.data, ...gallery]);
      setNewImage({ title: "", image: null });
      alert("Image uploaded!");
    } catch {
      alert("Failed to upload image.");
    }
  };

  const deleteImage = async (id) => {
    if (!confirm("Delete this image?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/gallery/${id}`);
      setGallery(gallery.filter(img => img.id !== id));
    } catch {
      alert("Failed to delete image.");
    }
  };

  // ✅ Fixed: added Content-Type header so FastAPI accepts the JSON body
  const updateImageTitle = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://127.0.0.1:8000/gallery/${editImage.id}`,
        { title: editImage.title },
        { headers: { "Content-Type": "application/json" } }
      );
      setGallery(gallery.map(img =>
        img.id === editImage.id ? { ...img, title: editImage.title } : img
      ));
      setEditImage(null);
      alert("Image updated!");
    } catch {
      alert("Failed to update image.");
    }
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin");
  };

  const exportCSV = () => {
    const headers = ["ID,Name,Category,Email,Phone,Registered At"];
    const rows = registrations.map(r =>
      `${r.id},${r.name},${r.category},${r.email},${r.phone},${r.created_at}`
    );
    const csv = [...headers, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "registrations.csv";
    a.click();
  };

  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Admin Dashboard</h2>
        <button onClick={logout} style={styles.logoutBtn}>Logout</button>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <p style={styles.statNum}>{registrations.length}</p>
          <p style={styles.statLabel}>Registrations</p>
        </div>
        <div style={styles.statCard}>
          <p style={styles.statNum}>{events.length}</p>
          <p style={styles.statLabel}>Events</p>
        </div>
        <div style={styles.statCard}>
          <p style={styles.statNum}>{gallery.length}</p>
          <p style={styles.statLabel}>Gallery Images</p>
        </div>
      </div>

      <div style={styles.tabs}>
        <button style={tab === "registrations" ? styles.activeTab : styles.tab} onClick={() => setTab("registrations")}>Registrations</button>
        <button style={tab === "events" ? styles.activeTab : styles.tab} onClick={() => setTab("events")}>Events</button>
        <button style={tab === "addEvent" ? styles.activeTab : styles.tab} onClick={() => setTab("addEvent")}>Add Event</button>
        <button style={tab === "gallery" ? styles.activeTab : styles.tab} onClick={() => setTab("gallery")}>Gallery</button>
      </div>

      {tab === "registrations" && (
        <div>
          <button onClick={exportCSV} style={styles.exportBtn}>Export CSV</button>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHead}>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map(r => (
                <tr key={r.id} style={styles.tr}>
                  <td style={styles.td}>{r.name}</td>
                  <td style={styles.td}>{r.category}</td>
                  <td style={styles.td}>{r.email}</td>
                  <td style={styles.td}>{r.phone}</td>
                  <td style={styles.td}>{new Date(r.created_at).toLocaleDateString()}</td>
                  <td style={styles.td}>
                    <button onClick={() => deleteRegistration(r.id)} style={styles.deleteBtn}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "events" && (
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Venue</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {events.map(ev => (
              <tr key={ev.id} style={styles.tr}>
                <td style={styles.td}>
                  {ev.image_url && (
                    <img src={ev.image_url} alt={ev.title}
                      style={{ width: "50px", height: "40px", objectFit: "cover", borderRadius: "4px", marginRight: "8px", verticalAlign: "middle" }} />
                  )}
                  {ev.title}
                </td>
                <td style={styles.td}>{ev.date}</td>
                <td style={styles.td}>{ev.venue}</td>
                <td style={styles.td}>
                  <button onClick={() => setEditEvent(ev)} style={styles.editBtn}>Edit</button>
                  <button onClick={() => deleteEvent(ev.id)} style={{...styles.deleteBtn, marginLeft: "8px"}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "addEvent" && (
        <form onSubmit={addEvent} style={styles.form}>
          <input style={styles.input} placeholder="Event Title" value={newEvent.title}
            onChange={e => setNewEvent({...newEvent, title: e.target.value})} required />
          <input style={styles.input} placeholder="Date (e.g. March 15, 2026)" value={newEvent.date}
            onChange={e => setNewEvent({...newEvent, date: e.target.value})} required />
          <input style={styles.input} placeholder="Venue" value={newEvent.venue}
            onChange={e => setNewEvent({...newEvent, venue: e.target.value})} required />
          <input style={styles.input} placeholder="Description (optional)" value={newEvent.description}
            onChange={e => setNewEvent({...newEvent, description: e.target.value})} />
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ fontSize: "14px", color: "#666", display: "block", marginBottom: "6px" }}>Event Poster (optional)</label>
            <input type="file" accept="image/*"
              onChange={e => setNewEvent({...newEvent, image: e.target.files[0]})}
              style={{ fontSize: "14px" }} />
          </div>
          <button type="submit" style={styles.button}>Add Event</button>
        </form>
      )}

      {tab === "gallery" && (
        <div>
          <form onSubmit={addImage} style={{...styles.form, marginBottom: "2rem"}}>
            <h3 style={{ marginBottom: "1rem", color: "#1a1a2e" }}>Upload Image</h3>
            <input style={styles.input} placeholder="Image title (optional)"
              value={newImage.title}
              onChange={e => setNewImage({...newImage, title: e.target.value})} />
            <div style={{ marginBottom: "1rem" }}>
              <input type="file" accept="image/*"
                onChange={e => setNewImage({...newImage, image: e.target.files[0]})}
                style={{ fontSize: "14px" }} />
            </div>
            <button type="submit" style={styles.button}>Upload Image</button>
          </form>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
            {gallery.map(img => (
              <div key={img.id} style={{ background: "white", borderRadius: "10px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                <img src={img.image_url} alt={img.title || "gallery"}
                  style={{ width: "100%", height: "160px", objectFit: "cover" }} />
                <div style={{ padding: "0.75rem" }}>
                  {img.title && <p style={{ fontSize: "13px", fontWeight: 500, marginBottom: "0.5rem" }}>{img.title}</p>}
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button onClick={() => setEditImage(img)} style={{...styles.editBtn, flex: 1}}>Edit</button>
                    <button onClick={() => deleteImage(img.id)} style={{...styles.deleteBtn, flex: 1}}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {editEvent && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: "2rem", borderRadius: "12px", width: "100%", maxWidth: "500px" }}>
            <h3 style={{ marginBottom: "1.5rem", color: "#1a1a2e" }}>Edit Event</h3>
            <form onSubmit={updateEvent}>
              <input style={styles.input} placeholder="Event Title" value={editEvent.title}
                onChange={e => setEditEvent({...editEvent, title: e.target.value})} required />
              <input style={styles.input} placeholder="Date" value={editEvent.date}
                onChange={e => setEditEvent({...editEvent, date: e.target.value})} required />
              <input style={styles.input} placeholder="Venue" value={editEvent.venue}
                onChange={e => setEditEvent({...editEvent, venue: e.target.value})} required />
              <input style={styles.input} placeholder="Description (optional)" value={editEvent.description || ""}
                onChange={e => setEditEvent({...editEvent, description: e.target.value})} />
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ fontSize: "14px", color: "#666", display: "block", marginBottom: "6px" }}>Change Poster (optional)</label>
                {editEvent.image_url && (
                  <img src={editEvent.image_url} alt="current poster"
                    style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px", marginBottom: "8px" }} />
                )}
                <input type="file" accept="image/*"
                  onChange={e => setEditEvent({...editEvent, image: e.target.files[0]})}
                  style={{ fontSize: "14px" }} />
              </div>
              <div style={{ display: "flex", gap: "1rem" }}>
                <button type="submit" style={styles.button}>Save Changes</button>
                <button type="button" onClick={() => setEditEvent(null)}
                  style={{...styles.button, background: "#888"}}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editImage && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: "2rem", borderRadius: "12px", width: "100%", maxWidth: "400px" }}>
            <h3 style={{ marginBottom: "1.5rem", color: "#1a1a2e" }}>Edit Image</h3>
            <img src={editImage.image_url} alt={editImage.title}
              style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px", marginBottom: "1rem" }} />
            <form onSubmit={updateImageTitle}>
              <input style={styles.input} placeholder="Image title"
                value={editImage.title || ""}
                onChange={e => setEditImage({...editImage, title: e.target.value})} />
              <div style={{ display: "flex", gap: "1rem" }}>
                <button type="submit" style={styles.button}>Save</button>
                <button type="button" onClick={() => setEditImage(null)}
                  style={{...styles.button, background: "#888"}}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "2rem", maxWidth: "1100px", margin: "0 auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { margin: 0, color: "#1a1a2e" },
  logoutBtn: { padding: "8px 16px", background: "#c62828", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" },
  stats: { display: "flex", gap: "1rem", marginBottom: "1.5rem" },
  statCard: { background: "#2e7d32", color: "white", padding: "1rem 2rem", borderRadius: "10px", textAlign: "center" },
  statNum: { fontSize: "32px", fontWeight: "bold", margin: 0 },
  statLabel: { margin: 0, fontSize: "14px" },
  tabs: { display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" },
  tab: { padding: "8px 20px", border: "1px solid #ddd", borderRadius: "6px", background: "white", cursor: "pointer" },
  activeTab: { padding: "8px 20px", border: "none", borderRadius: "6px", background: "#2e7d32", color: "white", cursor: "pointer" },
  exportBtn: { marginBottom: "1rem", padding: "8px 16px", background: "#1565c0", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" },
  table: { width: "100%", borderCollapse: "collapse", background: "white", borderRadius: "10px", overflow: "hidden" },
  tableHead: { background: "#f5f5f5" },
  th: { padding: "12px 16px", textAlign: "left", fontWeight: "600", fontSize: "14px", color: "#333" },
  tr: { borderBottom: "1px solid #eee" },
  td: { padding: "12px 16px", fontSize: "14px", color: "#444" },
  deleteBtn: { padding: "4px 12px", background: "#c62828", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" },
  editBtn: { padding: "4px 12px", background: "#1565c0", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" },
  form: { background: "white", padding: "2rem", borderRadius: "10px", maxWidth: "500px" },
  input: { width: "100%", padding: "12px", marginBottom: "1rem", border: "1px solid #ddd", borderRadius: "8px", fontSize: "15px", boxSizing: "border-box" },
  button: { width: "100%", padding: "12px", background: "#2e7d32", color: "white", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer" },
};