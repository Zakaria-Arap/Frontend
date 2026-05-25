import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

export default function Registration() {
  const [searchParams] = useSearchParams();
  const eventName = searchParams.get("event") || "";

  const [form, setForm] = useState({
    name: "",
    category: eventName,
    email: "",
    phone: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (eventName) setForm(prev => ({ ...prev, category: eventName }));
  }, [eventName]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      await axios.post("http://127.0.0.1:8000/registrations/", form);
      setMessage("Registration successful! We will contact you soon.");
      setForm({ name: "", category: "", email: "", phone: "" });
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>Participant Registration</h1>

      {eventName && (
        <div style={{ background: "#e8f5e9", padding: "0.75rem 1rem", borderRadius: "8px", marginBottom: "1.5rem", borderLeft: "4px solid #2e7d32", maxWidth: "500px", margin: "0 auto 1.5rem" }}>
          <p style={{ margin: 0, color: "#2e7d32", fontWeight: 600, fontSize: "14px" }}>
            Registering for: {eventName}
          </p>
        </div>
      )}

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Competition Category"
          value={form.category}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Submitting..." : "Submit Registration"}
        </button>
      </form>

      {message && <p className="success">{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}