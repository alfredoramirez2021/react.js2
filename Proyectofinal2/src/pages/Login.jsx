import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      return setError("La contraseña debe tener al menos 6 caracteres.");
    }

    try {
      if (isRegistering) {
        await register(email, password);
      } else {
        await login(email, password);
      }
      navigate("/admin"); // Redirige a la gestión tras loguearse
    } catch (err) {
      setError("Error de autenticación: verificá tu correo o contraseña.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "3rem auto", padding: "2rem", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2>{isRegistering ? "Crear Cuenta" : "Iniciar Sesión"}</h2>
      {error && <p style={{ color: "red", fontSize: "0.9rem" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "0.6rem" }}
        />
        <input
          type="password"
          placeholder="Contraseña (mín. 6 caracteres)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: "0.6rem" }}
        />
        <button type="submit" style={{ padding: "0.7rem", background: "#0d6efd", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          {isRegistering ? "Registrarse" : "Ingresar"}
        </button>
      </form>

      <p style={{ marginTop: "1rem", fontSize: "0.9rem", textAlign: "center" }}>
        {isRegistering ? "¿Ya tenés cuenta?" : "¿No tenés cuenta?"}{" "}
        <button 
          type="button" 
          onClick={() => setIsRegistering(!isRegistering)} 
          style={{ background: "none", border: "none", color: "#0d6efd", cursor: "pointer", textDecoration: "underline" }}
        >
          {isRegistering ? "Iniciá sesión acá" : "Registrate acá"}
        </button>
      </p>
    </div>
  );
}
