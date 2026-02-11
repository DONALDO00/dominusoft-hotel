import { Link } from "react-router-dom";

export default function Home() {
  const rooms = [
    {
      title: "Dhome Standarte",
      price: "40€ / natë",
      img: "/photo/dhom-standarte.jpeg",
    },
    {
      title: "Dhome Deluxe",
      price: "60€ / natë",
      img: "/photo/dhoma-lux.jpeg",
    },
    {
      title: "Suite",
      price: "90€ / natë",
      img: "/photo/suit-familjare.jpeg",
    },
  ];

  return (
    <div>
      <header className="bg-dark text-white py-5">
        <div className="container">
          <h1 className="fw-bold">Mirësevini në Dominusoft Hotel</h1>
          <p className="lead mb-4">Rezervo dhomën tënde shpejt dhe lehtë.</p>

          <div className="d-flex gap-2 flex-wrap">
            <Link className="btn btn-primary" to="/contact">
              Kontakto / Rezervo
            </Link>
            <Link className="btn btn-outline-light" to="/about">
              Rreth nesh
            </Link>
          </div>
        </div>
      </header>

      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-4">Dhomat</h2>

          <div className="row g-4">
            {rooms.map((r) => (
              <div className="col-md-4" key={r.title}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={r.img}
                    className="card-img-top"
                    alt={r.title}
                    style={{ height: 200, objectFit: "cover" }}
                  />

                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{r.title}</h5>
                    <p className="card-text mb-3">{r.price}</p>

                    <div className="mt-auto">
                      <Link
                        className="btn btn-primary w-100"
                        to="/contact"
                      >
                        Rezervo
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}