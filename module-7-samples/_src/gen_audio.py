import json, subprocess, os, re, concurrent.futures as cf

os.chdir('/workspace/sov101/m7/samples')
clips = json.load(open('_src/clips.json'))
A = 'assets/audio'
os.makedirs(A, exist_ok=True)

def tts(k):
    out = os.path.join(A, k + '.mp3')
    for _ in range(3):
        r = subprocess.run(
            ['edge-tts', '--voice', 'en-US-AvaNeural', '--rate=-8%', '--pitch=-2Hz',
             '--text', clips[k], '--write-media', out],
            capture_output=True
        )
        if r.returncode == 0 and os.path.exists(out) and os.path.getsize(out) > 500:
            break
    d = float(subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]
    ).decode().strip())
    # Measure leading silence for crisp OST cue onset
    sd = subprocess.run(
        ['ffmpeg', '-i', out, '-af', 'silencedetect=noise=-38dB:d=0.05', '-f', 'null', '-'],
        capture_output=True, text=True
    ).stderr
    m = re.search(r'silence_end:s*([0-9.]+)', sd)
    cue = round(float(m.group(1)), 3) if m and float(m.group(1)) < 0.8 else 0.25
    return k, round(d, 2), cue

with cf.ThreadPoolExecutor(6) as ex:
    rows = list(ex.map(tts, list(clips)))

dur = {k: d for k, d, _ in rows}
cues = {k: c for k, _, c in rows}
json.dump(dur, open('_src/durations.json', 'w'), indent=1)
json.dump(cues, open('_src/cues.json', 'w'), indent=1)
print('Generated', len(dur), 'clips; total duration:', round(sum(dur.values()), 1), 's')
