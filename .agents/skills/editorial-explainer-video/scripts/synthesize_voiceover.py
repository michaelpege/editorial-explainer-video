"""
Reusable Expressive Local Voiceover Synthesizer (Kokoro-82M ONNX + FFmpeg Mastering)
Usage:
  python synthesize_voiceover.py --script script.json --out-dir public/audio --meta-out src/audioMeta.json

script.json format:
{
  "scene_id": [
    ["Spoken phrase one?", 1.24, 0.16],
    ["Spoken phrase two.", 1.26, 0.20]
  ]
}
"""
import argparse
import json
import subprocess
import tempfile
import urllib.request
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

DEFAULT_MODEL_CACHE = Path.home() / ".cache" / "kokoro-onnx"
MODEL_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.fp16.onnx"
VOICES_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin"


def ensure_models(cache_dir: Path) -> tuple[Path, Path]:
    cache_dir.mkdir(parents=True, exist_ok=True)
    model_path = cache_dir / "kokoro-v1.0.fp16.onnx"
    voices_path = cache_dir / "voices-v1.0.bin"
    for url, dest in [(MODEL_URL, model_path), (VOICES_URL, voices_path)]:
        if dest.exists() and dest.stat().st_size > 1_000_000:
            continue
        print(f"Downloading {dest.name}...", flush=True)
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req) as resp, open(dest, "wb") as f:
            while chunk := resp.read(1024 * 512):
                f.write(chunk)
    return model_path, voices_path


def trim_silence(samples: np.ndarray, sr: int, threshold: float = 0.01) -> np.ndarray:
    idx = np.where(np.abs(samples) > threshold)[0]
    if len(idx) == 0:
        return samples
    pad = int(0.02 * sr)
    return samples[max(0, idx[0] - pad) : min(len(samples), idx[-1] + pad)]


def master_to_mp3(raw_wav: Path, out_mp3: Path):
    af = (
        "highpass=f=80,"
        "equalizer=f=165:t=q:w=1.1:g=1.4,"
        "equalizer=f=3400:t=q:w=1.2:g=2.6,"
        "acompressor=threshold=-18dB:ratio=3.0:attack=6:release=80:makeup=2,"
        "loudnorm=I=-16:TP=-1.5:LRA=8"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(raw_wav), "-af", af, "-c:a", "libmp3lame", "-b:a", "192k", str(out_mp3)],
        check=True,
    )


def get_duration(path: Path) -> float:
    return float(
        subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
            text=True,
        ).strip()
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--script", required=True, help="Path to JSON scene->phrases script")
    parser.add_argument("--out-dir", required=True, help="Output directory for mastered MP3 files")
    parser.add_argument("--meta-out", required=True, help="Output path for audioMeta.json")
    parser.add_argument("--cache-dir", default=str(DEFAULT_MODEL_CACHE))
    args = parser.parse_args()

    model_path, voices_path = ensure_models(Path(args.cache_dir))
    kokoro = Kokoro(str(model_path), str(voices_path))

    # Locked House Voice [5]: 65% am_fenrir + 35% am_puck lively YouTube explainer blend
    voice = (0.65 * kokoro.get_voice_style("am_fenrir") + 0.35 * kokoro.get_voice_style("am_puck")).astype(np.float32)

    script = json.loads(Path(args.script).read_text(encoding="utf-8"))
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    meta = {"voice": "65%-am_fenrir-35%-am_puck", "scenes": {}}

    with tempfile.TemporaryDirectory() as tmp:
        for scene_id, phrases in script.items():
            chunks, starts, cursor, sr = [], [], 0.0, 24000
            for text, spd, pause in phrases:
                starts.append(round(cursor, 3))
                samples, sr = kokoro.create(text, voice=voice, speed=float(spd), lang="en-us")
                samples = trim_silence(samples, sr)
                chunks.append(samples)
                cursor += len(samples) / sr
                chunks.append(np.zeros(int(float(pause) * sr), dtype=np.float32))
                cursor += float(pause)

            raw_wav = Path(tmp) / f"{scene_id}.wav"
            out_mp3 = out_dir / f"{scene_id}.mp3"
            sf.write(str(raw_wav), np.concatenate(chunks), sr)
            master_to_mp3(raw_wav, out_mp3)
            dur = get_duration(out_mp3)
            meta["scenes"][scene_id] = {
                "file": f"audio/{scene_id}.mp3",
                "durationSec": round(dur, 3),
                "frames30": int(round(dur * 30)),
                "phraseStartsSec": starts,
            }
            print(f"{scene_id}: {dur:.2f}s ({int(round(dur * 30))}f) beats={starts}", flush=True)

    meta_path = Path(args.meta_out)
    meta_path.parent.mkdir(parents=True, exist_ok=True)
    meta_path.write_text(json.dumps(meta, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
