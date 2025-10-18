import React, { useState } from "react";
import { auth } from "../../firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "../login/Login.css";
import "../../assets/colors/colors.css"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (err) {
      setError("Email o contraseña incorrectos ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="background-image"></div>
      <div className="login-box">
        <h2 className="title"> CineColmena</h2>
        <form className="inputs" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="button-login" type="submit">Entrar</button>
        </form>
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}
