import { useEffect, useState } from "react";
import axios from "axios";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/gallery/")
      .then(res => { setImages(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <h1>Gallery</h1>
      <p style={{ color: "#888", marginBottom: "2rem" }}>
        Photos from Kisii County Cultural Competitions and Festivals
      </p>

      {loading && <p>Loading gallery...</p>}

      {!loading && images.length === 0 && (
        <div style={{ textAlign: "center", padding: "4rem", color: "#aaa" }}>
          <p style={{ fontSize: "3rem" }}>🖼️</p>
          <p>No images yet. Check back soon!</p>
        </div>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "1rem"
      }}>
        {images.map(img => (
          <div key={img.id}
            onClick={() => setSelected(img)}
            style={{
              cursor: "pointer",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
              background: "white"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <img
              src={img.image_url}
              alt={img.title || "Gallery image"}
              style={{ width: "100%", height: "220px", objectFit: "cover" }}
            />
            {img.title && (
              <p style={{ padding: "0.75rem 1rem", margin: 0, fontWeight: 500, color: "#333" }}>
                {img.title}
              </p>
            )}
          </div>
        ))}
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.85)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 1000, cursor: "pointer"
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: "90vw", maxHeight: "90vh" }}>
            <img
              src={selected.image_url}
              alt={selected.title}
              style={{ maxWidth: "100%", maxHeight: "80vh", borderRadius: "8px", objectFit: "contain" }}
            />
            {selected.title && (
              <p style={{ color: "white", textAlign: "center", marginTop: "1rem", fontSize: "1.1rem" }}>
                {selected.title}
              </p>
            )}
            <p style={{ color: "#aaa", textAlign: "center", fontSize: "0.85rem" }}>
              Click anywhere to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
}