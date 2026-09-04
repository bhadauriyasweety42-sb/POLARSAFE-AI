from fastapi import FastAPI
import json
from pathlib import Path

app = FastAPI(title="POLARSAFE AI")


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