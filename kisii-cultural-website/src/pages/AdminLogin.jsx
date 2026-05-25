import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://127.0.0.1:8000/auth/login", form);
      localStorage.setItem("admin_token", res.data.access_token);
      navigate("/admin/dashboard");
    } catch {
      setError("Invalid username or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"#f0f2f5" }}>
      <div style={{ background:"white", padding:"2rem", borderRadius:"12px", boxShadow:"0 4px 20px rgba(0,0,0,0.1)", width:"100%", maxWidth:"400px" }}>
        <h2 style={{ margin:"0 0 0.25rem", color:"#1a1a2e" }}>Admin Login</h2>
        <p style={{ margin:"0 0 1.5rem", color:"#666", fontSize:"14px" }}>Kisii County Cultural Competitions</p>
        <form onSubmit={handleSubmit}>
          <input style={{ width:"100%", padding:"12px", marginBottom:"1rem", border:"1px solid #ddd", borderRadius:"8px", fontSize:"15px", boxSizing:"border-box" }} type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
          <input style={{ width:"100%", padding:"12px", marginBottom:"1rem", border:"1px solid #ddd", borderRadius:"8px", fontSize:"15px", boxSizing:"border-box" }} type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <button style={{ width:"100%", padding:"12px", background:"#2e7d32", color:"white", border:"none", borderRadius:"8px", fontSize:"16px", cursor:"pointer" }} type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {error && <p style={{ color:"red", marginTop:"1rem", textAlign:"center" }}>{error}</p>}
      </div>
    </div>
  );
}