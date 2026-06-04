import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../config/axiosConfig";

const AdminPanel: React.FC = () => {
  const [secretMessage, setSecretMessage] = useState(
    "Memverifikasi status Admin..."
  );
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const res = await API.get("/auth/admin");
        setSecretMessage(res.data.message);
      } catch (err: unknown) {
        setSecretMessage("Akses Ditolak: Server mendeteksi kamu bukan Admin.");
        console.error(err);
      }
    };

    fetchAdminData();
  }, []);

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#fff5f5",
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ color: "#c0392b" }}>👑 Area Rahasia Admin (Admin Panel)</h2>
      <p
        style={{
          backgroundColor: "#fde8e8",
          padding: "15px",
          borderRadius: "5px",
          border: "1px solid #f5b7b1",
        }}
      >
        <strong>Status Otentikasi Server:</strong> {secretMessage}
      </p>

      <br />
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "10px 15px",
          backgroundColor: "#34495e",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Kembali ke Dashboard Utama
      </button>
    </div>
  );
};

export default AdminPanel;
