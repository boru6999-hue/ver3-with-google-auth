import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      console.log("GOOGLE RESPONSE:", credentialResponse);
      
      setError("");
      setLoading(true);

      const res = await api.post("/auth/google", {
        credential: credentialResponse.credential,
      });

      login(res.data.data.token, res.data.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError("Google login failed");
  };

  return (
    <div
      style={{
        background: "var(--bg)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 380,
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 18,
          overflow: "hidden",
          boxShadow:
            "0 32px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        <div
          style={{
            height: 40,
            background: "rgba(255,255,255,0.03)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            padding: "0 14px",
            gap: 7,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f" }} />
          <span
            style={{
              flex: 1,
              textAlign: "center",
              fontSize: 12,
              color: "var(--text5)",
              fontWeight: 500,
              marginRight: 52,
            }}
          >
            AuraSync
          </span>
        </div>

        <div style={{ padding: "28px 28px 24px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginBottom: 26,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: "linear-gradient(135deg, #27272a, #18181b)",
                border: "1px solid var(--border2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
                boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 15, color: "var(--text)" }}>
                AS
              </span>
            </div>

            <h1
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: "var(--text)",
                marginBottom: 3,
              }}
            >
              Welcome to AuraSync
            </h1>

            <p style={{ fontSize: 13, color: "var(--text4)", textAlign: "center" }}>
              Continue with Google to access your workspace
            </p>
          </div>

          {error && (
            <div
              style={{
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: 10,
                padding: "9px 12px",
                marginBottom: 16,
                color: "#fca5a5",
                fontSize: 13,
              }}
            >
              {error}
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
            {loading ? (
              <button
                disabled
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: 9,
                  border: "none",
                  background: "var(--surface3)",
                  color: "var(--text4)",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "not-allowed",
                }}
              >
                Signing in...
              </button>
            ) : (
              <GoogleLogin onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;