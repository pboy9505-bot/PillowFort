"""Records the soundtrack with real sampled instruments.
Needs: fluidsynth, the FluidR3_GM soundfont (MIT licence), ffmpeg, node, and pip install mido numpy scipy.
Run:   python3 tools/make_music.py [song ...]
Tunes come from js/data/music.js. The flagship theme is written out by hand below."""
import json, os, random, subprocess, sys
import mido, numpy as np
from scipy.io import wavfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; TMP = '/tmp/mus'; OUT = ROOT + '/assets/music'
os.makedirs(TMP, exist_ok=True); os.makedirs(OUT, exist_ok=True)
SONGS = json.loads(subprocess.check_output(['node', '-e', "global.window={};require('%s/js/data/music.js');console.log(JSON.stringify(window.OPF.SONGS))" % ROOT]))
K = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def pc(s): return K[s[0]] + (s[1:].startswith('#')) - (s[1:].startswith('b'))
def midi(s): return 12 * (int(s[-1]) + 1) + pc(s[:-1])
TY = {'': [0, 4, 7], 'm': [0, 3, 7], '7': [0, 4, 7, 10], 'm7': [0, 3, 7, 10], 'maj7': [0, 4, 7, 11], 'dim': [0, 3, 6], 'sus': [0, 5, 7]}
def chord(c):
    n = 2 if len(c) > 1 and c[1] in '#b' else 1; return pc(c[:n]) % 12, TY[c[n:]]
def tune(t): return [[(None if x.split(':')[0] == '-' else midi(x.split(':')[0]), int(x.split(':')[1])) for x in b.split()] for b in t.split('|')]

class Band:
    """a list of notes on named players; one step = a sixteenth"""
    def __init__(s, bpm, swing=0, seed=1): s.bpm = bpm; s.sw = swing; s.n = []; s.p = {}; s.r = random.Random(seed); s.end = 0; s.cc = []
    def player(s, name, prog, vol=90, pan=64, rev=40, drum=False): s.p[name] = (prog, vol, pan, rev, drum)
    def note(s, who, at, dur, key, vel=90, tight=False):
        if key is None: return
        j = 0 if tight else s.r.gauss(0, 0.035); s.n.append((who, max(0, at + j), dur, int(key), max(8, min(127, int(vel + s.r.gauss(0, 4)))))); s.end = max(s.end, at + dur)
    def bend(s, who, at, dur, a, b): s.cc.append((who, at, dur, a, b))
    def time(s, at):
        """swing pushes the off beats back a little"""
        b = at % 4; f = b + (s.sw * 2 * (b / 2 if b < 2 else (4 - b) / 2)); return (at - b + f) * 60 / s.bpm / 4
    def save(s, path, only=None):
        m = mido.MidiFile(ticks_per_beat=960); names = [n for n in s.p if not only or n in only]; ch = [c for c in range(16) if c != 9]; i = 0
        for n in names:
            prog, vol, pan, rev, drum = s.p[n]; c = 9 if drum else ch[i]; i += 0 if drum else 1; t = mido.MidiTrack(); m.tracks.append(t); ev = [(0, mido.Message('program_change', channel=c, program=prog)), (0, mido.Message('control_change', channel=c, control=7, value=vol)), (0, mido.Message('control_change', channel=c, control=10, value=pan)), (0, mido.Message('control_change', channel=c, control=91, value=rev)), (0, mido.Message('control_change', channel=c, control=93, value=0 if drum else 12))]
            for w, at, dur, key, vel in s.n:
                if w != n: continue
                a = s.time(at) * 1920; b = max(a + 40, s.time(at + dur) * 1920 - 12); ev += [(a, mido.Message('note_on', channel=c, note=key, velocity=vel)), (b, mido.Message('note_off', channel=c, note=key))]
            for w, at, dur, a, b in s.cc:
                if w == n:
                    for q in range(17): ev.append((s.time(at + dur * q / 16) * 1920, mido.Message('pitchwheel', channel=c, pitch=int(max(-8191, min(8191, (a + (b - a) * q / 16) * 4096))))))
                    ev.append((s.time(at + dur) * 1920 + 5, mido.Message('pitchwheel', channel=c, pitch=0)))
            last = 0
            for q, e in sorted(ev, key=lambda e: (e[0], e[1].type != 'note_off')): t.append(e.copy(time=int(round(q)) - last)); last = int(round(q))
        m.save(path)

def render(b, bars, bar, name, bright=2.5, drum=1.0):
    """drums and band are recorded apart, then glued together; the ringing tail runs past the loop point"""
    L = b.time(bars * bar); st = {}
    for part, only in [('dr', [n for n in b.p if b.p[n][4]]), ('bd', [n for n in b.p if not b.p[n][4]])]:
        b.save(f'{TMP}/{name}_{part}.mid', only); subprocess.run(['fluidsynth', '-ni', '-g', '0.55', '-r', '44100', '-o', 'synth.reverb.room-size=0.55', '-o', 'synth.reverb.level=0.75', '-o', 'synth.reverb.damp=0.3', '-o', 'synth.chorus.level=0.6', '-o', 'synth.polyphony=512', '-F', f'{TMP}/{name}_{part}.wav', SF, f'{TMP}/{name}_{part}.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        _, w = wavfile.read(f'{TMP}/{name}_{part}.wav'); st[part] = w.astype(np.float32) / 32768
    n = int((L + 1.6) * 44100); mix = np.zeros((n, 2), np.float32); rms = lambda w: np.sqrt((w[:n] ** 2).mean()) + 1e-9
    a, d = st['bd'], st['dr']; mix[:min(n, len(a))] += a[:n] / rms(a) * 0.1
    if len(d) > 100 and rms(d) > 1e-6: d = np.tanh(d / rms(d) * 0.075 * 2.2) / 2.2 * drum; mix[:min(n, len(d))] += d[:n]
    f = np.ones(n); k = int(1.5 * 44100); f[-k:] = np.linspace(1, 0, k) ** 1.5; mix *= f[:, None].astype(np.float32); wavfile.write(f'{TMP}/{name}_mix.wav', 44100, mix)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{TMP}/{name}_mix.wav', '-af', f'highpass=f=32,equalizer=f=280:t=q:w=1:g=-1.8,treble=g={bright}:f=5500,acompressor=threshold=-20dB:ratio=2.6:attack=12:release=140:makeup=3,alimiter=limit=0.9,loudnorm=I=-15.5:TP=-1.2:LRA=9', '-ar', '44100', '-codec:a', 'libmp3lame', '-b:a', '112k', '-joint_stereo', '1', f'{OUT}/{name}.mp3'], check=True); return round(L, 3)

KICK, SNARE, HAT, OPEN, CRASH, RIDE, CLAP, STICK, TAMB, COW, JING = 36, 38, 42, 46, 49, 51, 39, 37, 54, 56, 83
def fill(b, at, bar, big=1):
    s = at + bar - 8
    for i, (k, v) in enumerate([(38, 70), (38, 80), (50, 88), (50, 92), (47, 96), (47, 98), (43, 104), (43, 110)]):
        if big or i > 3: b.note('drums', s + i, 1, k, v)
def near(root, lo): return lo + (root - lo) % 12

# lead, partner, answer, chords, pad, bass, kit, extras.  up = lift the last chorus a whole step
STYLE = {
    'sprint': dict(lead=73, two=9, ans=71, comp=28, pad=48, bass=34, kit=0, tag=61, up=2), 'funk': dict(lead=66, two=56, ans=61, comp=7, pad=16, bass=36, kit=8, tag=61, up=0), 'sockhop': dict(lead=65, two=66, ans=26, comp=0, pad=52, bass=32, kit=0, tag=61, up=2, clap=1),
    'tiptoe': dict(lead=71, two=12, ans=70, comp=45, pad=44, bass=32, kit=40, tag=45, up=0), 'waltz': dict(lead=10, two=40, ans=68, comp=45, pad=52, bass=32, kit=40, tag=48, up=0), 'march': dict(lead=56, two=72, ans=60, comp=57, pad=48, bass=58, kit=48, tag=61, up=2, march=1),
    'surf': dict(lead=27, two=61, ans=16, comp=26, pad=18, bass=34, kit=16, tag=61, up=2, tom=1), 'skate': dict(lead=11, two=73, ans=40, comp=46, pad=48, bass=32, kit=40, tag=48, up=2, jing=1), 'pep': dict(lead=16, two=61, ans=66, comp=7, pad=18, bass=36, kit=16, tag=61, up=2, clap=1),
    'strut': dict(lead=3, two=71, ans=57, comp=105, pad=21, bass=58, kit=32, tag=57, up=2), 'express': dict(lead=22, two=65, ans=110, comp=25, pad=17, bass=32, kit=40, tag=61, up=2, train=1), 'quiet': dict(lead=8, two=71, ans=70, comp=45, pad=44, bass=32, kit=40, tag=45, up=0),
    'sugar': dict(lead=80, two=9, ans=114, comp=13, pad=90, bass=38, kit=24, tag=62, up=2), 'merry': dict(lead=82, two=72, ans=21, comp=21, pad=19, bass=58, kit=0, tag=61, up=2, jing=1), 'ticktock': dict(lead=21, two=40, ans=71, comp=45, pad=44, bass=32, kit=0, tag=48, up=0, tick=1),
    'donot': dict(lead=6, two=68, ans=73, comp=46, pad=48, bass=43, kit=40, tag=48, up=0), 'lounge': dict(lead=11, two=66, ans=4, comp=4, pad=89, bass=32, kit=40, tag=26, up=0), 'sunrise': dict(lead=9, two=60, ans=73, comp=24, pad=48, bass=32, kit=0, tag=61, up=2, jing=1),
    'snowed': dict(lead=8, two=73, ans=68, comp=46, pad=48, bass=43, kit=40, tag=48, up=0), 'boss': dict(lead=61, two=57, ans=30, comp=44, pad=52, bass=36, kit=16, tag=55, up=1, tom=1), 'final': dict(lead=19, two=61, ans=30, comp=80, pad=52, bass=38, kit=16, tag=55, up=1, tom=1)}

def arrange(id):
    s, y = SONGS[id], STYLE[id]; bar = s.get('bar', 16); T = tune(s['tune']); C = [chord(c) for c in s['chords'].split()]; N = len(T); b = Band(s['bpm'], s.get('swing', 0) * 0.9, sum(map(ord, id))); soft = y['kit'] == 40
    b.player('lead', y['lead'], 112, 64, 45); b.player('two', y['two'], 88, 84, 50); b.player('ans', y['ans'], 92, 44, 55); b.player('comp', y['comp'], 74, 42, 35); b.player('pad', y['pad'], 54, 64, 70); b.player('bass', y['bass'], 104, 60, 14); b.player('tag', y['tag'], 78, 90, 50); b.player('drums', y['kit'], 100, 64, 22, True)
    # some instruments are naturally shy or loud, so set the melody against the rest
    g = {'surf': 5, 'skate': 6, 'strut': 9, 'lounge': 10, 'sunrise': 2, 'tiptoe': -6, 'sockhop': -5, 'merry': -6, 'snowed': -3, 'march': -2}.get(id, 0); k = 10 ** (-abs(g) / 40)
    for n in (['lead'] if g < 0 else ['two', 'ans', 'comp', 'pad', 'bass', 'tag'] if g else []): v = list(b.p[n]); v[1] = int(v[1] * (k if n != 'bass' else k ** 0.6)); b.p[n] = tuple(v)
    pos = 0
    def section(kind, n, off=0, start=0):
        nonlocal pos
        for i in range(n):
            at = pos + i * bar; r, t = C[(start + i) % len(C)]; r = (r + off) % 12; up3 = near(r, 55); full = kind in ('A2', 'A3'); q = 0.72 if kind == 'B' else 0.8 if kind == 'I' else 1
            # bass
            for j in range(bar):
                c = s['bass'][j % len(s['bass'])]
                if c != '.' and not (kind == 'B' and j % 8): b.note('bass', at + j, 2 if kind != 'B' else 5, near(r, 33 if y['bass'] != 58 else 34) + {'R': 0, '3': t[1], '5': 7, '6': 9, '7': 10, '8': 12}[c], 98 * (0.9 if j else 1))
            # chords
            if kind != 'I' or i > 1:
                if s['comp'] == 'arp':
                    for j in range(0, bar, 2): b.note('comp', at + j, 2, near(r, 60) + (t + [12])[[0, 1, 2, 3, 2, 1][(j // 2) % 6] % (len(t) + 1)], 70 * q)
                else:
                    for j in range(bar):
                        if s['comp'][j % len(s['comp'])] == 'x':
                            for v in t: b.note('comp', at + j, 1.6 if y['comp'] not in (4, 46, 24, 25) else 4, near(r + v, 57), (74 if j % 4 else 82) * q)
            if full or kind == 'B' or s.get('pad'):
                for v in t[:3]: b.note('pad', at, bar - 0.3, near(r + v, 55), 58 if kind != 'A3' else 74)
            # melody
            M = T[(start + i) % N]; j = 0
            for k, l in M:
                if k is not None:
                    k += off; v = 100 if j % 4 == 0 else 90
                    if kind in ('A1', 'A2', 'A3'): b.note('lead', at + j, l * 0.94, k, v + 6)
                    if kind == 'A2': b.note('two', at + j, l * 0.92, k - 12 if y['two'] in (57, 60, 61, 66, 70) else k, v - 14)
                    if kind == 'A3':
                        b.note('two', at + j, l * 0.92, k if y['two'] not in (9, 72) else k + 12, v - 8)
                        if l > 1:  # a harmony underneath, picked from the chord
                            h = max([x for x in range(k - 9, k - 2) if (x - r) % 12 in t] or [k - 12]); b.note('ans', at + j, l * 0.9, h, v - 22)
                    if kind == 'B': b.note('ans' if (i // 2) % 2 == 0 else 'two', at + j, l * 0.96, k - (12 if y['ans'] in (70, 60, 66, 57) and (i // 2) % 2 == 0 else 0), v - 6)
                j += l
            # answers in the gaps, stabs on the big finish
            if kind in ('A2', 'A3') and i % 4 == 3:
                for j, d in [(bar - 6, 1.4), (bar - 3, 2)]:
                    for v in t[:3]: b.note('tag', at + j, d, near(r + v, 60), 92)
            if kind == 'A3' and i % 2 == 0:
                for v in t[:3]: b.note('tag', at, 2, near(r + v, 60), 96)
            # drums
            loud = {'I': 0.75, 'A1': 0.92, 'A2': 1, 'B': 0.6, 'A3': 1.06}[kind]
            for row, key, vel in [('kick', KICK, 108), ('snare', SNARE if not soft else 38, 96), ('hat', HAT, 66), ('snap', STICK if soft else CLAP, 84), ('jingle', TAMB, 60)]:
                p = s.get(row)
                if not p or (kind == 'B' and row == 'snare'): continue
                for j in range(bar):
                    if p[j % len(p)] == 'x': b.note('drums', at + j, 1, key, vel * loud * (1 if j % 4 == 0 or row != 'hat' else 0.78) * (0.55 if row == 'snare' and j % 8 != 4 and bar == 16 else 1))
            if full and not soft:
                for j in range(2, bar, 4): b.note('drums', at + j, 1, OPEN if kind == 'A3' else HAT, 58)
                for j in range(0, bar, 2): b.note('drums', at + j, 1, TAMB, 44 if j % 4 else 58)
            if y.get('tom') and kind != 'B':
                for j, k in [(0, 45), (3, 45), (6, 48), (10, 45), (11, 45), (14, 43)]: b.note('drums', at + j, 1, k, 78 * loud)
            if y.get('train'):
                for j in range(bar): b.note('drums', at + j, 1, 38, (64 if j % 4 == 2 else 34) * loud)
            if y.get('march') and kind != 'B':
                for j in (0, 3, 4, 6, 8, 11, 12, 13, 14, 15): b.note('drums', at + j, 1, 38, (92 if j % 4 == 0 else 58) * loud)
            if y.get('tick'):
                for j in range(0, bar, 4): b.note('drums', at + j, 1, 76 if j % 8 == 0 else 77, 78)
            if y.get('clap') and kind != 'I':
                for j in (4, 12): b.note('drums', at + j, 1, CLAP, 80 * loud)
            if y.get('jing'):
                for j in range(0, bar, 2): b.note('drums', at + j, 1, JING, 26 if j % 4 else 40)
            if i == n - 1 and kind != 'B': fill(b, at, bar, 0 if soft else 1)
            if i == 0 and kind != 'I' and not (soft and kind == 'B'): b.note('drums', at, 8, CRASH, 62 if soft else 96)
        if kind == 'I' and not soft:
            r, t = C[0]
            for v in t: b.note('tag', pos + (n - 1) * bar + bar - 2, 1.6, near(r + v, 60), 100)
        pos += n * bar
    section('I', 4); section('A1', N); section('A2', N); section('B', min(N, 8)); section('A3', N, y['up'])
    return render(b, pos // bar, bar, id, 1.0 if soft else 2.5, 0.8 if soft else 1.0)

# ---------------------------------------------------------------- the flagship theme
def theme(id='bureau', chase=False):
    """Past Bedtime: twangy spy guitar, marching drums, a brass gang and one toy piano"""
    b = Band(158 if not chase else 172, 0, 7); bar = 16
    for n, p, v, pan, rev in [('gtr', 27, 116, 58, 60), ('bari', 26, 96, 74, 50), ('bass', 34, 108, 62, 12), ('tpt', 56, 104, 80, 45), ('bone', 57, 98, 46, 45), ('horn', 60, 104, 40, 60), ('brass', 61, 96, 64, 45), ('str', 48, 78, 64, 65), ('trem', 44, 74, 64, 60), ('piz', 45, 100, 86, 40), ('clar', 71, 100, 48, 45), ('toy', 9, 84, 92, 45), ('xyl', 13, 90, 34, 40), ('timp', 47, 110, 64, 45)]: b.player(n, p, v, pan, rev)
    b.player('drums', 16, 104, 64, 20, True); at = 0
    A = tune('B4:2 E5:2 G5:3 F#5:1 E5:4 D#5:4 | E5:6 B4:2 -:4 B4:2 D5:2 | E5:2 G5:2 C6:3 B5:1 G5:4 E5:4 | F#5:6 D#5:2 B4:8 | B4:2 E5:2 G5:3 F#5:1 G5:4 B5:4 | A5:3 C6:1 B5:2 A5:2 E5:8 | C6:3 B5:1 A5:4 F#5:4 D#5:4 | E5:4 E5:1 -:1 E5:2 -:8'); AC = 'Em Em C B7 Em Am B7 Em'.split()
    B = tune('D5:6 G5:2 B5:6 A5:2 | A5:4 F#5:4 D5:8 | E5:6 G5:2 B5:4 D6:4 | C6:4 B5:2 A5:2 G5:8 | D6:6 B5:2 G5:4 B5:4 | C6:6 A5:2 E5:4 A5:4 | E6:4 D6:4 C6:4 A5:4 | B5:8 D#6:8'); BC = 'G D Em C G Am C B7'.split()
    S = tune('-:2 E5:1 -:1 G5:2 F#5:1 -:1 E5:1 -:3 B4:1 -:3 | -:2 E5:1 -:1 G5:2 A#5:1 -:1 A5:1 -:3 G5:1 -:3 | -:2 A5:1 -:1 C6:2 B5:1 -:1 A5:1 -:3 E5:1 -:3 | D#5:2 F#5:2 A5:2 C6:2 B5:4 -:4 | -:2 E5:1 -:1 G5:2 F#5:1 -:1 E5:1 -:3 B4:1 -:3 | -:2 G5:1 -:1 B5:2 C#6:1 -:1 D6:1 -:3 B5:1 -:3 | C6:1 -:1 A5:1 -:1 F#5:1 -:1 D#5:1 -:1 C6:1 -:1 A5:1 -:1 F#5:1 -:1 D#5:1 -:1 | B4:2 D#5:2 F#5:2 A5:2 B5:2 -:6'); SC = 'Em Em Am B7 Em G B7 B7'.split()
    RIFF = [0, None, 0, 3, None, 5, None, 6, 5, None, 3, None, 0, None, -2, None]
    def bass(at, c, mode):
        r, t = chord(c); r = near(r, 35)
        if mode == 'riff':
            for j, x in enumerate(RIFF):
                if x is not None: b.note('bass', at + j, 1.6, r + (x if t[1] == 3 or x not in (3,) else 4), 108 if j % 4 == 0 else 94); b.note('bari', at + j, 1.3, r + 12 + (x if t[1] == 3 or x not in (3,) else 4), 84)
        elif mode == 'march':
            for j, x in [(0, 0), (4, 7), (8, 0), (10, 0), (12, 7), (14, t[1])]: b.note('bass', at + j, 1.8, r + x, 104)
        else:
            for j, x in [(0, 0), (4, 3 if t[1] == 3 else 4), (8, 5), (12, 6)]: b.note('bass', at + j, 1.6, r + x, 92)
    def beat(at, kind, last=False):
        if kind == 'surf':
            for j in (0, 6, 8, 14): b.note('drums', at + j, 1, KICK, 112)
            for j, v in ((4, 108), (6, 74), (12, 110)): b.note('drums', at + j, 1, SNARE, v)
            for j in range(0, 16, 2): b.note('drums', at + j, 1, RIDE if chase else HAT, 82 if j % 4 == 0 else 62)
            for j in range(16): b.note('drums', at + j, 1, TAMB, 52 if j % 4 == 2 else 26)
        if kind == 'march':
            for j in (0, 8): b.note('drums', at + j, 1, KICK, 112)
            for j, v in enumerate([100, 40, 50, 74, 104, 40, 74, 50, 100, 40, 50, 74, 104, 74, 84, 90]): b.note('drums', at + j, 1, SNARE, v * 0.9)
            for j in (4, 12): b.note('drums', at + j, 1, CLAP, 82)
            for j in range(2, 16, 4): b.note('drums', at + j, 1, OPEN, 60)
        if kind == 'sneak':
            for j in (4, 12): b.note('drums', at + j, 1, 39, 58); b.note('drums', at + j, 1, STICK, 88)
            for j in range(0, 16, 2): b.note('drums', at + j, 1, 70, 44 if j % 4 else 60)
            b.note('drums', at, 1, KICK, 78)
        if last: fill(b, at, 16)
    def stab(at, c, js, who='brass', v=106, d=1.5, lo=60):
        r, t = chord(c)
        for j in js:
            for x in t[:3]: b.note(who, at + j, d, near(r + x, lo), v)
    def pad(at, c, who='str', v=70, lo=55):
        r, t = chord(c)
        for x in t[:3]: b.note(who, at, 15.6, near(r + x, lo), v)
    def sing(who, at, M, v=100, o=0, l=0.94):
        j = 0
        for k, d in M:
            if k is not None: b.note(who, at + j, d * l, k + o, v + (6 if j % 4 == 0 else 0))
            j += d
    # intro: count-in, then the riff builds
    for j in (0, 4, 8, 12): b.note('drums', at + j, 1, STICK, 100)
    for i in range(4):
        a = at + 16 * (i + 1); bass(a, 'Em', 'riff'); beat(a, 'surf' if i > 1 else 'sneak', i == 3)
        if i > 1: pad(a, 'Em', 'trem', 62 + i * 8, 59); stab(a, 'Em' if i == 2 else 'B7', (0, 3, 6) if i == 3 else (0,))
    for j in (0, 2, 4, 5, 6, 7): b.note('timp', at + 72 + j, 1, 47 if j < 5 else 40, 84 + j * 4)
    at += 80
    def gang(at, lift):  # the main tune
        for i in range(8):
            a = at + i * 16; bass(a, AC[i], 'riff' if i not in (3, 6) else 'march'); beat(a, 'surf', i == 7); sing('gtr', a, A[i], 108)
            if i % 2 == 0 and i < 7: b.bend('gtr', a + 4, 1.2, -0.5, 0)
            if lift: sing('tpt', a, A[i], 98); sing('bone', a, A[i], 90, -12); pad(a, AC[i], 'str', 66)
            if lift > 1: sing('toy', a, A[i], 88, 12); sing('xyl', a, A[i], 82, 12)
            stab(a, AC[i], {1: (8, 10, 11), 3: (8, 11, 14), 5: (8, 11), 7: (0, 4, 6)}.get(i, (0,) if lift else ()), 'brass', 104)
        b.note('drums', at, 8, CRASH, 104)
    gang(at, 0); at += 128; gang(at, 1); at += 128
    # the anthem: the whole club marching
    b.note('drums', at, 8, CRASH, 108)
    for i in range(8):
        a = at + i * 16; bass(a, BC[i], 'march'); beat(a, 'march', i == 7); sing('horn', a, B[i], 106, -12); sing('tpt', a, B[i], 102); pad(a, BC[i], 'str', 78, 60); r, t = chord(BC[i])
        for j in range(0, 16, 2): b.note('toy', a + j, 2, near(r, 72) + (t[:3] + [12])[[0, 1, 2, 3, 2, 1, 2, 1][j // 2]], 74)
        b.note('timp', a, 2, near(r, 40), 100); b.note('timp', a + 12, 2, near(r + 7, 40), 88); stab(a, BC[i], (0, 6), 'bone', 84, 1.6, 52)
    at += 128
    # tiptoe past the grown-ups
    for i in range(8):
        a = at + i * 16; bass(a, SC[i], 'walk'); beat(a, 'sneak'); sing('clar' if (i // 4) == 0 else 'xyl', a, S[i], 98); sing('piz', a, S[i], 88, -12)
        if i in (3, 7): stab(a, 'B7', (8,) if i == 3 else (), 'piz', 100, 1, 64)
        if i > 5: pad(a, 'B7', 'trem', 50 + (i - 5) * 22, 59)
    for j in range(16): b.note('drums', at + 112 + j, 1, SNARE, 44 + j * 5)
    for j in range(8): b.note('timp', at + 120 + j, 1, 47, 74 + j * 6)
    at += 128
    gang(at, 2); at += 128
    if chase:
        b.note('drums', at, 8, CRASH, 108)
        for i in range(8): a = at + i * 16; bass(a, BC[i], 'riff' if i % 2 else 'march'); beat(a, 'surf', i == 7); sing('tpt', a, B[i], 104); sing('gtr', a, B[i], 100, -12); sing('xyl', a, B[i], 80, 12); pad(a, BC[i], 'str', 80, 60); stab(a, BC[i], (0, 3, 6, 11), 'bone', 86, 1.2, 52)
        at += 128
    # tag: three knocks on the secret door
    for i in range(2): a = at + i * 16; bass(a, 'Em', 'riff'); beat(a, 'surf', i == 1); stab(a, 'C' if i == 0 else 'B7', (0, 3, 6, 10, 12)); pad(a, 'C' if i == 0 else 'B7', 'trem', 84, 59)
    at += 32
    return render(b, at // 16, 16, id, 2.0)

if __name__ == '__main__':
    ids = sys.argv[1:] or ['bureau', 'chase'] + list(STYLE); path = ROOT + '/js/data/recordings.js'; old = {}
    if os.path.exists(path): old = json.loads(open(path).read().split('OPF.RECORDINGS = ')[1].split(';\n')[0])
    from concurrent.futures import ThreadPoolExecutor
    def one(i): L = theme('bureau') if i == 'bureau' else theme('chase', True) if i == 'chase' else arrange(i); print(i, L, os.path.getsize(f'{OUT}/{i}.mp3') // 1024, 'KB', flush=True); return i, L
    with ThreadPoolExecutor(2) as ex: old.update(dict(ex.map(one, ids)))
    open(path, 'w').write('/* RECORDINGS: length in seconds of each recorded song before it loops. Made by tools/make_music.py */\n(function (OPF) {\n  OPF.RECORDINGS = ' + json.dumps(old) + ';\n})(window.OPF = window.OPF || {});\n')
