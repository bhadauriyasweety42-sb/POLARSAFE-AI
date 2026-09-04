import { Radio, Satellite, Compass, Clock, CheckCircle } from "lucide-react";

export function LiveOperationsView() {

  const waypoints = [
    { name: "WP-01 DEPARTURE (KING GEORGE ISL.)", lat: "62°12′S", lon: "58°58′W", dist: "0 km", status: "PASSED", time: "06:00 UTC" },
    { name: "WP-02 BRANSFIELD NORTH PASS", lat: "63°10′S", lon: "60°15′W", dist: "140 km", status: "PASSED", time: "11:20 UTC" },
    { name: "WP-03 GERLACHE STRAIT ENTRANCE", lat: "64°15′S", lon: "61°45′W", dist: "295 km", status: "ACTIVE (NEXT)", time: "14:40 UTC" },
    { name: "WP-04 BISMARCK SOUNDING CORRIDOR", lat: "64°55′S", lon: "63°50′W", dist: "480 km", status: "PLANNED", time: "22:15 UTC" },
    { name: "WP-05 GRANDIDIER CHANNEL DEEP", lat: "65°35′S", lon: "64°40′W", dist: "710 km", status: "PLANNED", time: "+1d 08:00" },
    { name: "WP-06 ROTHERA STATION APPROACH", lat: "67°34′S", lon: "68°08′W", dist: "1,850 km", status: "DESTINATION", time: "+6d 04:00" },
  ];

  const satellitePasses = [
    { sat: "Sentinel-1A (C-SAR)", type: "SAR RADAR", time: "12:48 UTC (In 22 min)", status: "SCHEDULED", coverage: "Gerlache & Weddell NW" },
    { sat: "Sentinel-2B (MSI)", type: "OPTICAL", time: "14:15 UTC (In 1h 49m)", status: "SCHEDULED", coverage: "Antarctic Peninsula Central" },
    { sat: "AMSR2 (JAXA)", type: "MICROWAVE", time: "16:30 UTC", status: "DOWNLINK READY", coverage: "Pan-Antarctic 3.1km Grid" },
    { sat: "CryoSat-2 (SIRAL)", type: "RADAR ALTIMETER", time: "19:10 UTC", status: "SCHEDULED", coverage: "Ice Thickness & Freeboard" },
  ];

  return (
    <div
      style={{
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        minHeight: "100%",
      }}
    >
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Radio size={20} color="#10B981" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>LIVE OPERATIONS & TELEMETRY CONSOLE</h1>
            <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10B981" }}>
              WATCH OFFICER BRIDGE LINK ACTIVE
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Real-time Antarctic ship-to-shore communications, satellite acquisition timelines, and waypoint tracking.
          </p>
        </div>

        <span className="hud-badge" style={{ background: "rgba(247, 147, 26, 0.15)", color: "var(--primary)" }}>
          DEMO TELEMETRY / SIMULATED AIS
        </span>
      </div>

      {/* Comms & Sensor Health Strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        <div className="hud-panel" style={{ padding: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div className="hud-label" style={{ fontSize: 8 }}>IRIDIUM CERTUS 700</div>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
            CONNECTED (704 kbps)
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)" }}>HIGH LATITUDE POLAR BACKBONE</div>
        </div>

        <div className="hud-panel" style={{ padding: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div className="hud-label" style={{ fontSize: 8 }}>STARLINK MARITIME POLAR</div>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
            ACTIVE (142 Mbps)
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)" }}>LATENCY: 48 ms · 64°S LATITUDE</div>
        </div>

        <div className="hud-panel" style={{ padding: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div className="hud-label" style={{ fontSize: 8 }}>ECDIS INTEGRATION</div>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)", marginTop: 4 }}>
            IEC 61174 FEED OK
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)" }}>ROUTE C OVERLAY BROADCASTING</div>
        </div>

        <div className="hud-panel" style={{ padding: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div className="hud-label" style={{ fontSize: 8 }}>X-BAND MARINE RADAR</div>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "var(--cyan)", marginTop: 4 }}>
            24 NM SCAN SWEEP
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)" }}>ARPA TRACKING: 12 TARGETS</div>
        </div>
      </div>

      {/* Main Grid: Waypoint Flight Plan (Left) + Satellite Schedule & Radar Feed (Right) */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 14 }}>
        {/* Waypoint Progression */}
        <div className="hud-panel" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div className="hud-label">EXPEDITION ROUTE WAYPOINT TIMETABLE (ROUTE C)</div>
            <span className="hud-badge" style={{ background: "rgba(56, 189, 248, 0.15)", color: "var(--cyan)" }}>
              TOTAL 1,850 KM
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {waypoints.map((wp) => {
              const isNext = wp.status.includes("ACTIVE");
              const isPassed = wp.status === "PASSED";

              return (
                <div
                  key={wp.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 12px",
                    borderRadius: 8,
                    background: isNext
                      ? "rgba(247, 147, 26, 0.12)"
                      : isPassed
                      ? "rgba(16, 185, 129, 0.08)"
                      : "rgba(30, 41, 59, 0.25)",
                    border: isNext
                      ? "1px solid var(--primary)"
                      : isPassed
                      ? "1px solid rgba(16, 185, 129, 0.3)"
                      : "1px solid var(--border)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {isPassed ? (
                      <CheckCircle size={16} color="#10B981" />
                    ) : isNext ? (
                      <Compass size={16} color="var(--primary)" className="radar-sweep" />
                    ) : (
                      <Clock size={16} color="var(--muted)" />
                    )}

                    <div>
                      <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 12, color: "#FFFFFF" }}>
                        {wp.name}
                      </div>
                      <div className="font-mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}>
                        {wp.lat} · {wp.lon} · DISTANCE: {wp.dist}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div
                      className="hud-badge"
                      style={{
                        background: isNext ? "rgba(247, 147, 26, 0.2)" : isPassed ? "rgba(16, 185, 129, 0.2)" : "transparent",
                        color: isNext ? "var(--primary)" : isPassed ? "#10B981" : "var(--muted)",
                        fontSize: 9,
                      }}
                    >
                      {wp.status}
                    </div>
                    <div className="font-mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}>
                      {wp.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Next Satellite Overpasses & Target Contacts */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Satellite Timeline */}
          <div className="hud-panel" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Satellite size={16} color="var(--cyan)" />
              <span className="hud-label">UPCOMING SATELLITE PASSES</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {satellitePasses.map((p) => (
                <div
                  key={p.sat}
                  style={{
                    background: "rgba(30, 41, 59, 0.3)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    padding: "8px 10px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF" }}>{p.sat}</span>
                    <span className="hud-badge" style={{ fontSize: 8, color: "var(--cyan)" }}>
                      {p.type}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                    <span className="font-mono" style={{ fontSize: 10, color: "var(--primary)" }}>{p.time}</span>
                    <span style={{ fontSize: 9, color: "var(--muted)" }}>{p.coverage}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AIS / Radar Contacts Overview */}
          <div className="hud-panel" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="hud-label">AIS EXPEDITION TRAFFIC NEARBY</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 11, fontFamily: "var(--font-mono)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", background: "rgba(30,41,59,0.25)", borderRadius: 6 }}>
                <span style={{ color: "#FFFFFF" }}>RRS SIR DAVID ATTENBOROUGH</span>
                <span style={{ color: "var(--cyan)" }}>48 NM NW · 10.2 kn</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", background: "rgba(30,41,59,0.25)", borderRadius: 6 }}>
                <span style={{ color: "#FFFFFF" }}>RV POLARSTERN</span>
                <span style={{ color: "var(--cyan)" }}>112 NM NE · 8.4 kn</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", background: "rgba(30,41,59,0.25)", borderRadius: 6 }}>
                <span style={{ color: "var(--danger)" }}>ICE-042 (Alpha-Frag)</span>
                <span style={{ color: "var(--danger)" }}>3.4 km CPA · 1.2 kn</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
