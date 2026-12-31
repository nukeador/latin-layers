#!/usr/bin/env python3
"""Generate compact, non-audio activity envelopes from locally available stems.

Requires ffmpeg and NumPy. Never downloads audio. Run from repository root.
"""
import hashlib
import json
import math
import subprocess
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
RATE = 8000
BINS_PER_SECOND = 10
LEVELS = 15
MANIFESTS = ("manifest.json", "manifest-toda-una-vida-clave.json")


def envelope(file, count):
    decoded = subprocess.check_output([
        "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error",
        "-i", str(file), "-ac", "2", "-ar", str(RATE), "-f", "f32le", "-"
    ])
    samples = np.frombuffer(decoded, dtype=np.float32).reshape(-1, 2)
    if abs(len(samples) / RATE - count) > 2:
        raise ValueError(f"Unexpected audio duration: {file}")
    samples = samples[:count * RATE]
    samples = np.pad(samples, ((0, count * RATE - len(samples)), (0, 0)))
    power = np.mean(samples.reshape(count, BINS_PER_SECOND, RATE // BINS_PER_SECOND, 2) ** 2, axis=2)
    db = 10 * np.log10(np.maximum(np.max(power, axis=(1, 2)), 1e-12))
    high = np.percentile(db, 95)
    floor = max(high - 25, -75)
    levels = np.round(np.clip((db - floor) / max(high - floor, 1), 0, 1) * LEVELS)
    return levels.astype(int).tolist()


def generate(root=ROOT):
    target = root / "activity"
    target.mkdir(exist_ok=True)
    for name in MANIFESTS:
        manifest = json.loads((root / name).read_text())
        duration = manifest["duracion_s"]
        count = math.ceil(duration)
        tracks = {}
        for track in manifest["pistas"]:
            if track.get("referencia"):
                continue
            url = track["url"]
            file = root / url.split("?", 1)[0]
            tracks[track["id"]] = {
                "url": url,
                "sha256": hashlib.sha256(file.read_bytes()).hexdigest(),
                "energy": envelope(file, count),
            }
        payload = {"version": 1, "id": manifest["id"], "duration": duration,
                   "binS": 1, "levels": LEVELS, "tracks": tracks}
        path = target / (manifest["id"] + ".json")
        path.write_text(json.dumps(payload, separators=(",", ":"), ensure_ascii=False) + "\n")
        print(f"{path.name}: {len(tracks)} tracks, {path.stat().st_size} bytes")


if __name__ == "__main__":
    generate()
