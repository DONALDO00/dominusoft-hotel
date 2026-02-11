import { useState } from "react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        return alert(data.message);
      }

      alert("✅ Mesazhi u dërgua me sukses!");

      setForm({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

    } catch (err) {
      alert("Gabim lidhje me serverin");
    }
  };

  return (
    <div className="container my-5">
      <h2>Na Kontaktoni</h2>

      <form onSubmit={handleSubmit} className="mt-4">

        <input
          name="name"
          className="form-control mb-3"
          placeholder="Emri"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          className="form-control mb-3"
          placeholder="Telefon"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          className="form-control mb-3"
          placeholder="Mesazhi"
          rows="4"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary w-100">
          Dërgo Mesazhin
        </button>

      </form>
    </div>
  );
}