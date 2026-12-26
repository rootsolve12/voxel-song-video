"""Word timings for a song. usage: python transcribe.py SONG [hi|en|...] [OUT_DIR]
Separates the vocals with Demucs, then runs faster-whisper twice (vocals and full mix) in short parts.
Prints word@seconds. Compare the two passes; where they differ, ask the person for the lyric."""
import sys, subprocess, pathlib
song = pathlib.Path(sys.argv[1]).resolve(); lang = sys.argv[2] if len(sys.argv) > 2 else "hi"
out = pathlib.Path(sys.argv[3] if len(sys.argv) > 3 else "timing").resolve(); out.mkdir(parents=True, exist_ok=True)
wav = out / "song.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(song), "-vn", "-ar", "44100", str(wav)], check=True)
subprocess.run([sys.executable, "-m", "demucs", "--two-stems", "vocals", "-o", str(out), str(wav)], check=True)
import numpy as np
from faster_whisper import WhisperModel
def load(path):  # 16 kHz mono through ffmpeg, so it does not depend on the installed PyAV version
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.float32)
model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
for name, path in [("VOCALS", out / "htdemucs" / "song" / "vocals.wav"), ("FULL MIX", wav)]:
    audio = load(path); total = len(audio) / 16000; print("==", name); s = 0.0
    while s < total - 1:
        e = min(total, s + 14)
        segs, _ = model.transcribe(audio[int(s * 16000):int(e * 16000)], language=lang, beam_size=5, word_timestamps=True, condition_on_previous_text=False)
        print(f"[{s:.0f}-{e:.0f}]", " ".join(f"{w.word.strip()}@{s + w.start:.2f}" for q in segs for w in q.words)); s += 12
