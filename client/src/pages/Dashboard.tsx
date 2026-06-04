import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../config/axiosConfig";

const Dashboard: React.FC = () => {
  const [message, setMessage] = useState("Memuat data rahasia...");
  const [userInfo, setUserInfo] = useState<{
    username: string;
    email: string;
    role: string;
  } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Melakukan GET request ke backend (Cookie ikut dikirim otomatis oleh Axios)
        const res = await API.get("/auth/dashboard");
        setMessage(res.data.message);
        setUserInfo(res.data.dataUser);
      } catch (err: unknown) {
        setMessage("Gagal memuat data rahasia. Sesi mungkin habis.");
        console.error(err);
      }
    };

    fetchDashboardData();
  }, []);

  const handleLogout = async () => {
    try {
      // Panggil API logout agar backend menghapus HttpOnly Cookie
      await API.post("/auth/logout");

      // Hapus data user non-sensitif dari localStorage
      localStorage.removeItem("user");

      // Tendang kembali ke halaman login
      navigate("/login");
    } catch (err) {
      console.error("Gagal logout:", err);
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ color: "#2c3e50" }}>🔒 Halaman Dashboard</h2>
      <p
        style={{
          backgroundColor: "#e8f4f8",
          padding: "10px",
          borderRadius: "5px",
        }}
      >
        <strong>Respon dari Server:</strong> {message}
      </p>

      {userInfo && (
        <div
          style={{
            marginTop: "20px",
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "5px",
          }}
        >
          <h3>Profil Pengguna (Dari Database):</h3>
          <p>
            <strong>Username:</strong> {userInfo.username}
          </p>
          <p>
            <strong>Email:</strong> {userInfo.email}
          </p>
          <p>
            <strong>Hak Akses / Role:</strong>{" "}
            <span style={{ color: "blue", fontWeight: "bold" }}>
              {userInfo.role}
            </span>
          </p>
        </div>
      )}

      <br />
      <button
        onClick={handleLogout}
        style={{
          padding: "10px 20px",
          backgroundColor: "#e74c3c",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout dari Sistem
      </button>
    </div>
  );
};

export default Dashboard;
