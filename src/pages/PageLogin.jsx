import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PageLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(username, password);
    if (result.ok) navigate("/");
    else alert("❌ Username หรือ Password ไม่ถูกต้อง");
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #fafafa 0%, #e5e5e5 100%)",
        fontFamily: "'Kanit', sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "2rem 2.5rem",
          borderRadius: "12px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          width: "320px",
          textAlign: "center",
          animation: "fadeIn 0.8s ease",
        }}
      >
        <img
          src="/picture/logo.png"
          alt="Logo"
          style={{
            width: "80px",
            marginBottom: "10px",
            borderRadius: "50%",
            border: "2px solid #000",
            boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
          }}
          onError={(e) => (e.target.src = "https://via.placeholder.com/80")}
        />
        <h2 style={{ color: "#000" }}>🔒 เข้าสู่ระบบ</h2>
        <p style={{ color: "#444", marginBottom: "1rem" }}>
          เข้าสู่ระบบเพื่อเข้าถึงระบบจัดการภายใน
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="ชื่อผู้ใช้"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
              border: "1px solid #aaa",
              outline: "none",
              backgroundColor: "#f9f9f9",
              color: "#111",
            }}
          />
          <input
            type="password"
            placeholder="รหัสผ่าน"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #aaa",
              outline: "none",
              backgroundColor: "#f9f9f9",
              color: "#111",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "10px 0",
              width: "100%",
              borderRadius: "8px",
              backgroundColor: "#000",
              color: "#fff",
              border: "none",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#333")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#000")}
          >
            เข้าสู่ระบบ
          </button>
        </form>

        <p
          style={{
            color: "#666",
            fontSize: "0.85rem",
            marginTop: "15px",
            lineHeight: "1.4",
          }}
        >
          💡 ยังไม่มีบัญชี? ติดต่อผู้ดูแลเพื่อสมัครสมาชิก<br />
          <strong>user:</strong> user / <strong>pass:</strong> user123<br />
          <strong>admin:</strong> admin / <strong>pass:</strong> admin123
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
