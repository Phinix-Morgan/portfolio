import { ImageResponse } from "next/og";

export const alt = "Shivansh — AI / ML Engineer. Language models from scratch. Products that ship.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background:
            "linear-gradient(135deg, #08090b 0%, #0d1017 55%, #1a130a 100%)",
          color: "#f3efe6",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-120px",
            width: "560px",
            height: "560px",
            borderRadius: "999px",
            background:
              "radial-gradient(circle, rgba(255,180,84,0.36) 0%, rgba(255,122,69,0.08) 48%, rgba(0,0,0,0) 72%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "76px",
            right: "76px",
            top: "150px",
            height: "1px",
            background:
              "linear-gradient(90deg, rgba(243,239,230,0.18), rgba(243,239,230,0.02))",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #ffd9a6, #ffb454)",
              color: "#0b0b0d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "34px",
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "19px",
              letterSpacing: "4px",
              color: "#a6a29a",
              textTransform: "uppercase",
            }}
          >
            Shivansh · AI / ML Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            marginTop: "40px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "20px",
              fontSize: "82px",
              fontWeight: 700,
              letterSpacing: "-3px",
              lineHeight: 1,
            }}
          >
            <span>Language models from</span>
            <span style={{ color: "#ffb454", fontStyle: "italic" }}>scratch.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "20px",
              fontSize: "82px",
              fontWeight: 700,
              letterSpacing: "-3px",
              lineHeight: 1.05,
            }}
          >
            <span>Products that</span>
            <span style={{ color: "#ffb454", fontStyle: "italic" }}>ship.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(243,239,230,0.16)",
            paddingTop: "26px",
            fontSize: "22px",
            color: "#a6a29a",
          }}
        >
          <span>GPTs from zero · Full-stack AI systems</span>
          <span style={{ color: "#ffd9a6" }}>github.com/Phinix-Morgan</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
