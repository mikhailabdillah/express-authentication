import React from "react";
import { useNavigate } from "react-router-dom";

const Unauthorized: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "50px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ color: "#e74c3c", fontSize: "48px" }}>
        403 - Akses Dilarang
      </h1>
      <p style={{ fontSize: "18px" }}>
        Maaf, kamu tidak memiliki izin atau hak akses untuk melihat halaman ini.
      </p>
      <br />
      <button
        onClick={() => navigate("/dashboard")}
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
      >
        Kembali ke Dashboard Anda
      </button>
    </div>
  );
};

export default Unauthorized;
