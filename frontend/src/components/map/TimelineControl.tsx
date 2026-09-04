import { useState, useEffect } from "react";
import { useMission } from "../../context/MissionContext";
import { Play, Pause, RotateCcw } from "lucide-react";

const TIMELINE_STEPS = [
  { hour: 0, label: "NOW" },
  { hour: 12, label: "+12H" },
  { hour: 24, label: "+24H" },
  { hour: 48, label: "+48H" },
  { hour: 72, label: "+72H" },
];

export function TimelineControl() {
  const { timelineHour, setTimelineHour } = useMission();
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTimelineHour(
        timelineHour === 0 ? 12 :
        timelineHour === 12 ? 24 :
        timelineHour === 24 ? 48 :
        timelineHour === 48 ? 72 : 0
      );
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying, timelineHour, setTimelineHour]);

  return (
    <div
      className="hud-panel"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "8px 16px",
        background: "rgba(255, 255, 255, 0.94)",
        border: "1px solid #94A3B8",
        boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)",
        color: "#0F2942",
      }}
    >
      {/* Playback Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          title={isPlaying ? "Pause Forecast" : "Play 72h Forecast"}
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: isPlaying ? "#EA580C" : "rgba(241, 245, 249, 0.9)",
            color: isPlaying ? "#FFFFFF" : "#0F2942",
            border: "1px solid #CBD5E1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.15s ease",
          }}
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} style={{ marginLeft: 1 }} />}
        </button>

        <button
          onClick={() => {
            setIsPlaying(false);
            setTimelineHour(0);
          }}
          title="Reset to NOW"
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "rgba(241, 245, 249, 0.9)",
            color: "#475569",
            border: "1px solid #CBD5E1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <RotateCcw size={12} />
        </button>
      </div>

      <div style={{ width: 1, height: 20, background: "#CBD5E1" }} />

      {/* Timeline Steps */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span className="hud-label" style={{ fontSize: 9, color: "#475569" }}>FORECAST:</span>
        <div style={{ display: "flex", gap: 6 }}>
          {TIMELINE_STEPS.map((step) => {
            const isSelected = timelineHour === step.hour;
            return (
              <button
                key={step.hour}
                onClick={() => {
                  setIsPlaying(false);
                  setTimelineHour(step.hour);
                }}
                style={{
                  padding: "5px 12px",
                  borderRadius: 9999,
                  background: isSelected ? "var(--grad-primary)" : "rgba(241, 245, 249, 0.9)",
                  color: isSelected ? "#030304" : "#334155",
                  border: isSelected ? "none" : "1px solid #CBD5E1",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: isSelected ? 700 : 600,
                  cursor: "pointer",
                  boxShadow: isSelected ? "0 0 10px rgba(247, 147, 26, 0.4)" : "none",
                  transition: "all 0.15s ease",
                }}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ width: 1, height: 20, background: "#CBD5E1" }} />

      {/* Simulated Time Readout */}
      <div className="font-mono" style={{ fontSize: 11, color: "#334155" }}>
        T+{timelineHour}H · <span style={{ color: "#C2410C", fontWeight: 700 }}>{timelineHour === 0 ? "OBSERVED TELEMETRY" : "PREDICTIVE ENSEMBLE"}</span>
      </div>
    </div>
  );
}
