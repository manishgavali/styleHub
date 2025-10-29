import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(" http://localhost:3001/auth/register", { name, email, password });
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      nav("/products");
    } catch (err) {
      console.error("Register failed:", err?.response?.data || err.message);
      alert(err?.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h2>Create account</h2>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8 }}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn primary" type="submit">Create account</button>
          <button type="button" className="btn secondary" onClick={() => nav("/login")}>Back to login</button>
        </div>
      </form>
    </div>
  );
}