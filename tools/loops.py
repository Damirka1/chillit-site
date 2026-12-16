#!/usr/bin/env python3
"""Turns the takes of the IDE into short silent loops for the site.

    tools/loops.py <folder with takes> <public/media/xx> [name ...]

A take is <name>.mov (3840x2400, 60 fps) with a log <name>.tsv. The pointer is not in the
takes; it is drawn here from the log. The end of a loop dissolves into its beginning.
"""
import subprocess, sys, tempfile, pathlib

HERE = pathlib.Path(__file__).parent
# name: first frame, last frame, still frames at the end, pointer start, pointer hidden from, loop?
# A last or hidden frame like ("applied", 123) counts from that event in the log.
TAKES = {
    "typing":     (4, None, 70, None, None, True),
    "assistant":  (4, ("applied", 123), 60, (1100, 420), ("applied", 35), True),
    "running":    (80, 558, 0, None, None, True),
    "debugging":  (20, 294, 0, (400, 620), None, False),
    "kanban":     (0, 254, 60, (520, 470), None, True),
    "gantt":      (0, 254, 60, (700, 480), None, True),
    "committing": (4, ("written", 88), 80, None, None, True),
}
SEAM = 20

def ease(x):
    x = min(1, max(0, x)); return 4 * x**3 if x < .5 else 1 - (-2 * x + 2)**3 / 2

def pointer(log, start, count):
    """Where the pointer is in every frame; a hover glides there in 26 frames."""
    events = [(int(f), k, float(x), float(y)) for f, k, x, y in (l.split("\t") for l in log.read_text().splitlines()) if k in ("hover", "move", "down", "up")]
    out, pos, i = [], start, 0
    for f in range(count):
        while i < len(events) and f >= events[i][0] + (4 if events[i][1] == "hover" else 0):
            pos = events[i][2:]; i += 1
        at = pos
        if i < len(events) and events[i][1] == "hover":
            q = ease((f - events[i][0] + 22) / 26); at = tuple(a + (b - a) * q for a, b in zip(pos, events[i][2:]))
        out.append(at)
    return out

def moment(clips, name, value):
    if not isinstance(value, tuple): return value
    return next(int(l.split("\t")[0]) for l in (clips / f"{name}.tsv").read_text().splitlines() if l.split("\t")[1] == value[0]) + value[1]

def frames(path):
    return int(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", str(path)]))

def webp(source, frame, target):
    """The first picture of a loop; sharp comes with Astro."""
    with tempfile.TemporaryDirectory() as tmp:
        png = f"{tmp}/s.png"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(source), "-vf", f"select='eq(n,{frame})',scale=1920:-1:flags=lanczos", "-frames:v", "1", png], check=True)
        subprocess.run(["node", "-e", f"import('sharp').then(m => m.default('{png}').webp({{ quality: 84, smartSubsample: true }}).toFile('{target}'))"], check=True, cwd=HERE.parent)

def build(clips, out, name):
    first, last, hold, start, hide, loop = TAKES[name]
    last = moment(clips, name, last) or frames(clips / f"{name}.mov") - 1
    hide = moment(clips, name, hide)
    n = last - first + 1 + hold
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp); graph = "[0:v]"
        inputs = ["-i", str(clips / f"{name}.mov")]
        if start:
            spots = pointer(clips / f"{name}.tsv", start, last + 1)
            lines = [f"{f/60:.5f} overlay@p x {x*3-6:.2f}, overlay@p y {(y*3-6) if hide is None or f < hide else 4000:.2f};" for f, (x, y) in enumerate(spots)]
            (tmp / "p.cmd").write_text("\n".join(lines))
            inputs += ["-i", str(HERE / "cursor.png")]
            graph = f"[0:v]sendcmd=f={tmp/'p.cmd'},format=yuv444p[v];[v][1:v]overlay@p=x={spots[0][0]*3-6}:y={spots[0][1]*3-6}:eval=frame[o];[o]"
        graph += f"trim=start_frame={first}:end_frame={last+1},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop={hold},scale=1920:1200:flags=lanczos,format=yuv420p,fps=60"
        if loop:
            graph += (f",split=3[a][b][c];[a]trim=start_frame={SEAM}:end_frame={n-SEAM},setpts=PTS-STARTPTS[m];"
                      f"[b]trim=start_frame={n-SEAM},setpts=PTS-STARTPTS[e];[c]trim=end_frame={SEAM},setpts=PTS-STARTPTS[s];"
                      f"[e][s]blend=all_expr='A*(1-N/{SEAM})+B*N/{SEAM}'[x];[m][x]concat=n=2:v=1[z]")
        else: graph += "[z]"
        master = tmp / "m.mkv"
        subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", graph, "-map", "[z]", "-c:v", "libx264", "-qp", "8", "-preset", "ultrafast", str(master)], check=True)
        color = "-color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv".split()
        gop = "240" if loop else "20"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(master), "-an", "-c:v", "libx264", "-preset", "slower", "-crf", "24", "-g", gop, "-pix_fmt", "yuv420p", *color, "-movflags", "+faststart", str(out / f"{name}.mp4")], check=True)
        webp(master, 0, (out / f"{name}.webp").resolve())
    print(name, n, *[f"{(out / f'{name}{e}').stat().st_size // 1024} KB" for e in (".mp4", ".webp")], flush=True)

clips, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
names = sys.argv[3:] or [*TAKES, "languages"]
for name in names:
    if name != "languages": build(clips, out, name); continue
    for i in range(8): webp(clips / "languages.mov", i * 2 + 1, (out / f"language-{i}.webp").resolve())
