import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    try {
      await api.post("/api/auth/register", form);
      setMsg({ type: "success", text: "U regjistrua me sukses ✅" });
      navigate("/login");
    } catch (err) {
      setMsg({ type: "danger", text: err?.response?.data?.message || "Register dështoi ❌" });
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 520 }}>
      <h2 className="fw-bold mb-3">Register</h2>

      {msg.text && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      <form className="card p-4 shadow-sm" onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Emri</label>
          <input className="form-control" name="name" required value={form.name} onChange={onChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className="form-control" type="email" name="email" required value={form.email} onChange={onChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input className="form-control" type="password" name="password" required value={form.password} onChange={onChange} />
        </div>

        <button className="btn btn-primary w-100" type="submit">Regjistrohu</button>

        <div className="text-center mt-3">
          Ke llogari? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}
