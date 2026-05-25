
export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Kisii County Cultural Competitions</h1>
        <p>
          Empowering students and all county residents through cultural
          festivals, music, drama, poetry, and national competitions.
        </p>
        <a href="/registration" className="btn">Register Now</a>
      </section>

      <section className="cards">
        <div className="card">
          <h3>County Competitions</h3>
          <p>Participate in annual Kisii cultural competitions and showcase talent.</p>
        </div>

        <div className="card">
          <h3>National Festivals</h3>
          <p>Represent Kisii County at national cultural and performing arts festivals.</p>
        </div>

        <div className="card">
          <h3>Community Inclusion</h3>
          <p>Open for students, youth groups, elders, and all county residents.</p>
        </div>
      </section>
    </div>
  );
}
