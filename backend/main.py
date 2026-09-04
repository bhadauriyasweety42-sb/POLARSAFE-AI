from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json
from pathlib import Path

app = FastAPI(title="POLARSAFE AI")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def load_environment():
    project_root = Path(__file__).resolve().parent.parent
    json_file = project_root / "data" / "mock_evnironment.json"

    if not json_file.is_file():
        raise FileNotFoundError(f"Environment data not found: {json_file}")

    with json_file.open("r", encoding="utf-8") as file:
        return json.load(file)


@app.get("/health")
def health():
    return {
        "status": "ok",
        "message": "POLARSAFE AI backend is running"
    }


@app.get("/environment")
def get_environment():
    return load_environment()

@app.get("/risk")
def get_risk():
    environment = load_environment()

    return {
        "sea_ice_risk": environment["sea_ice"]["risk"],
        "iceberg_risk": environment["iceberg"]["risk"],
        "weather_risk": environment["weather"]["risk"],
        "ocean_risk": environment["ocean"]["risk"],
        "overall_risk": 22
    }


@app.get("/routes")
def get_routes():
    return {
        "recommended_route": "Route B",
        "routes": [
            {
                "name": "Route A",
                "risk": 42,
                "fuel": 120,
                "eta_hours": 18
            },
            {
                "name": "Route B",
                "risk": 18,
                "fuel": 105,
                "eta_hours": 17
            },
            {
                "name": "Route C",
                "risk": 25,
                "fuel": 110,
                "eta_hours": 19
            }
        ]
    }


@app.post("/simulate")
def simulate_environmental_change():
    return {
        "previous_route": "Route B",
        "new_route": "Route C",
        "previous_risk": 18,
        "new_risk": 76
    }