import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Admin.css";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm]       = useState({ email: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // TODO: reemplazar con supabase.auth.signInWithPassword
    setTimeout(() => {
      setLoading(false);
      if (form.email === "admin@ollascomunes.pe" && form.password === "admin123") {
        navigate("/admin/dashboard");
      } else {
        setError("Credenciales incorrectas. Verifica tu correo y contraseña.");
      }
    }, 800);
  };

  return (
    <div className="login-root">
      <div className="login-card">

        <div className="login-brand">
          <span className="login-logo">🍲</span>
          <h1>Panel Administrativo</h1>
          <p>Ollas Comunes Perú</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="fg">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email" name="email" type="email"
              placeholder="correo@ejemplo.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="fg">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password" name="password" type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? "Ingresando…" : "Ingresar al panel"}
          </button>

          <button
            type="button" className="btn-forgot"
            onClick={() => alert("Recuperación por correo — próximamente")}
          >
            ¿Olvidaste tu contraseña?
          </button>
        </form>

        <button className="btn-back" onClick={() => navigate("/")}>
          ← Volver a la página principal
        </button>
      </div>
    </div>
  );
}