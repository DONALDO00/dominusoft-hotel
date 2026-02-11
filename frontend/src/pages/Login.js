import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    try {
      const res = await api.post("/api/auth/login", form);
      const token = res.data?.token;
      const user = res.data?.user;

      localStorage.setItem("token", token || "");
      localStorage.setItem("user", JSON.stringify(user || {}));

      setMsg({ type: "success", text: "U kyçe me sukses ✅" });
      navigate("/dashboard");
    } catch (err) {
      setMsg({ type: "danger", text: err?.response?.data?.message || "Login dështoi ❌" });
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 520 }}>
      <h2 className="fw-bold mb-3">Login</h2>

      {msg.text && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      <form className="card p-4 shadow-sm" onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className="form-control" type="email" name="email" required value={form.email} onChange={onChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input className="form-control" type="password" name="password" required value={form.password} onChange={onChange} />
        </div>

        <button className="btn btn-primary w-100" type="submit">Kyçu</button>

        <div className="text-center mt-3">
          S’ke llogari? <Link to="/register">Register</Link>
        </div>
      </form>
    </div>
  );
}
