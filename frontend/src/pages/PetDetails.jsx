import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getPet } from "../api/owner";
import { getCurrentUser } from "../api/auth";
import { requestAdoption } from "../api/adopter";
import AdoptButton from "../components/pets/AdoptButton";

const statusConfig = {
  Available: { color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0", dot: "#22c55e" },
  Requested: { color: "#d97706", bg: "#fffbeb", border: "#fde68a", dot: "#f59e0b" },
  Adopted:   { color: "#6b7280", bg: "#f9fafb", border: "#e5e7eb", dot: "#9ca3af" },
};

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || statusConfig.Available;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "4px 12px", borderRadius: 999,
      background: cfg.bg, border: `1px solid ${cfg.border}`,
      color: cfg.color, fontSize: 12, fontWeight: 600, letterSpacing: "0.04em",
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: "50%",
        background: cfg.dot, display: "inline-block",
      }} />
      {status}
    </span>
  );
}

function InfoPill({ icon, label, value }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", gap: 4,
      padding: "14px 18px",
      background: "var(--color-bg-subtle, #f8f9fa)",
      borderRadius: 14,
      border: "1px solid var(--color-border, #e9ecef)",
      flex: "1 1 140px",
      minWidth: 0,
    }}>
      <span style={{ fontSize: 11, fontWeight: 600, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase" }}>
        {icon} {label}
      </span>
      <span style={{ fontSize: 15, fontWeight: 600, color: "var(--color-text, #111827)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {value || "—"}
      </span>
    </div>
  );
}

function SectionHeading({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <span style={{
        display: "inline-block", width: 3, height: 18,
        borderRadius: 2, background: "#6366f1",
      }} />
      <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#6b7280", letterSpacing: "0.07em", textTransform: "uppercase" }}>
        {children}
      </h2>
    </div>
  );
}

export default function PetDetails() {
  const { id } = useParams();

  const [pet, setPet] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requested, setRequested] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const petRes = await getPet(id);
        const petData = petRes.data?.data || null;
        setPet(petData);
        if (petData?.status === "Requested") setRequested(true);
        try {
          const userRes = await getCurrentUser();
          setUser(userRes.data?.data || null);
        } catch {
          setUser(null);
        }
      } catch (err) {
        console.log(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleRequestAdoption = async () => {
    try {
      await requestAdoption(pet.id);
      setRequested(true);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 16,
        background: "#f5f5f7",
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%",
          border: "3px solid #e5e7eb", borderTopColor: "#6366f1",
          animation: "spin 0.75s linear infinite",
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ color: "#9ca3af", fontSize: 14, margin: 0 }}>Loading pet details…</p>
      </div>
    );
  }

  if (!pet) {
    return (
      <div style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 12,
        background: "#f5f5f7",
      }}>
        <span style={{ fontSize: 48 }}>🐾</span>
        <p style={{ color: "#ef4444", fontWeight: 600, fontSize: 16, margin: 0 }}>Pet not found</p>
        <p style={{ color: "#9ca3af", fontSize: 14, margin: 0 }}>This profile may have been removed.</p>
      </div>
    );
  }

  const imageUrl =
    pet.images?.length > 0 ? `http://localhost:8080${pet.images[0]}` : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #eef2ff 0%, #f5f5f7 60%)",
      padding: "32px 16px 64px",
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        .pet-card { animation: fadeUp 0.45s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        .img-wrap img { transition: transform 0.6s cubic-bezier(0.22,1,0.36,1); }
        .img-wrap:hover img { transform: scale(1.03); }
        .info-pill:hover { background: #eff6ff !important; border-color: #bfdbfe !important; transition: all 0.2s; }
      `}</style>

      <div
        className="pet-card"
        style={{
          maxWidth: 720, margin: "0 auto",
          background: "#fff",
          borderRadius: 24,
          boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05), 0 20px 50px -12px rgba(99,102,241,0.12)",
          overflow: "hidden",
        }}
      >
        {/* ── HERO IMAGE ── */}
        <div
          className="img-wrap"
          style={{ position: "relative", height: 320, background: "#f1f0ff", overflow: "hidden" }}
        >
          {imageUrl ? (
            <>
              {!imageLoaded && (
                <div style={{
                  position: "absolute", inset: 0, display: "flex",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    border: "3px solid #e5e7eb", borderTopColor: "#6366f1",
                    animation: "spin 0.75s linear infinite",
                  }} />
                </div>
              )}
              <img
                src={imageUrl}
                alt={pet.name}
                onLoad={() => setImageLoaded(true)}
                style={{
                  width: "100%", height: "100%", objectFit: "cover",
                  display: imageLoaded ? "block" : "none",
                }}
              />
            </>
          ) : (
            <div style={{
              height: "100%", display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 8,
              color: "#c7d2fe",
            }}>
              <span style={{ fontSize: 64 }}>🐾</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: "#a5b4fc" }}>No photo yet</span>
            </div>
          )}

          {/* Floating status badge over image */}
          <div style={{ position: "absolute", top: 16, right: 16 }}>
            <StatusBadge status={pet.status} />
          </div>

          {/* Subtle gradient at bottom of image */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: 80,
            background: "linear-gradient(to top, rgba(255,255,255,0.9), transparent)",
          }} />
        </div>

        {/* ── CONTENT ── */}
        <div style={{ padding: "28px 32px 36px" }}>

          {/* Name + Location */}
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ margin: "0 0 6px", fontSize: 32, fontWeight: 700, color: "#111827", letterSpacing: "-0.02em" }}>
              {pet.name}
            </h1>
            {pet.location && (
              <p style={{ margin: 0, fontSize: 14, color: "#9ca3af", display: "flex", alignItems: "center", gap: 4 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                {pet.location}
              </p>
            )}
          </div>

          {/* Info pills grid */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 28 }}>
            <InfoPill icon="🎂" label="Age" value={pet.age} />
            <InfoPill icon="🐕" label="Breed" value={pet.breed} />
            <InfoPill icon="💉" label="Health" value={pet.healthStatus} />
            <InfoPill icon="" label="Gender" value={pet.gender} />
            <InfoPill icon="👤" label="Owner" value={pet.ownerName} />

          </div>

          {/* Owner card
          {pet.ownerName && (
            <div style={{ marginBottom: 24 }}>
              <SectionHeading>Listed by</SectionHeading>
              <div style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "14px 18px",
                background: "#fafafa", border: "1px solid #f3f4f6",
                borderRadius: 14,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
                  background: "linear-gradient(135deg,#6366f1,#818cf8)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em",
                }}>
                  {pet.ownerName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#111827" }}>
                    {pet.ownerName}
                  </p>
                  <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>Pet Owner</p>
                </div>
              </div>
            </div>
          )} */}

          {/* Description */}
          {pet.description && (
            <div style={{ marginBottom: 24 }}>
              <SectionHeading>About {pet.name}</SectionHeading>
              <p style={{
                margin: 0, fontSize: 15, lineHeight: 1.75, color: "#374151",
                background: "#fafafa", padding: "16px 18px",
                borderRadius: 12, border: "1px solid #f3f4f6",
              }}>
                {pet.description}
              </p>
            </div>
          )}

          {/* Divider */}
          <div style={{ height: 1, background: "#f3f4f6", marginBottom: 24 }} />

          {/* Adopt Button */}
          {user?.role === "Adopter" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <AdoptButton
                status={pet.status}
                requested={requested}
                onClick={handleRequestAdoption}
              />
              {requested && (
                <p style={{
                  textAlign: "center", fontSize: 13, color: "#6b7280", margin: 0,
                }}>
                  Your request has been sent ✓ — we'll be in touch soon.
                </p>
              )}
            </div>
          )}

          {!user && (
            <p style={{
              textAlign: "center", fontSize: 13, color: "#9ca3af",
              background: "#f9fafb", padding: "12px 16px", borderRadius: 10, margin: 0,
            }}>
              Sign in as an adopter to request this pet.
            </p>
          )}

        </div>
      </div>
    </div>
  );
}