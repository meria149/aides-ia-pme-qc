import { ImageResponse } from "next/og";

export const alt = "Aides IA PME Québec : subventions, crédits d'impôt et prêts pour l'IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 80, height: 80, borderRadius: 18, background: "white", color: "#1d4ed8", fontSize: 40, fontWeight: 800 }}>IA</div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>Aides IA PME Québec</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1 }}>Subventions, crédits d&apos;impôt et prêts pour l&apos;IA</div>
          <div style={{ fontSize: 34, marginTop: 20, color: "#bfdbfe" }}>Le tableau à jour pour les PME du Québec</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 28 }}>
          <div style={{ display: "flex", background: "#34d399", color: "#064e3b", padding: "8px 20px", borderRadius: 999, fontWeight: 700 }}>Ouvert</div>
          <div style={{ display: "flex", background: "rgba(255,255,255,0.15)", padding: "8px 20px", borderRadius: 999 }}>Liens officiels · Date de vérification</div>
        </div>
      </div>
    ),
    size,
  );
}
