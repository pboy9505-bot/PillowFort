"""Builds the "Garage Built" sound pack: js/data/sounds.js
Every effect is a few real recordings (all public domain, CC0) layered, tuned and trimmed.
Recordings: npm package game-sound-effects (Kenney.nl, OpenGameArt, Freesound). Horns and chimes: FluidR3_GM soundfont.
Run:  python3 tools/make_sounds.py <folder of recordings>"""
import base64, glob, json, os, random, subprocess, sys
import numpy as np, mido
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC = sys.argv[1]; SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; SR = 44100; TMP = '/tmp/mus'; os.makedirs(TMP, exist_ok=True)
F = {os.path.basename(f)[:-4]: f for f in glob.glob(SRC + '/**/*.mp3', recursive=True)}; cache = {}
def raw(n):
    if n not in cache:
        w = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', F[n], '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy(); k = np.argmax(np.abs(w) > np.abs(w).max() * 0.06); cache[n] = w[max(0, k - 60):]
    return cache[n]
def norm(w): return w / (np.abs(w).max() + 1e-9)
def filt(w, lo=0, hi=0):
    if lo: w = sosfilt(butter(2, lo, 'hp', fs=SR, output='sos'), w)
    if hi: w = sosfilt(butter(2, min(hi, 20000), 'lp', fs=SR, output='sos'), w)
    return w
def speed(w, p):
    """p can be one number, or (start, end) to slide the pitch like a tape"""
    a, b = p if isinstance(p, tuple) else (p, p); n = int(len(w) / ((a + b) / 2)); r = np.linspace(a, b, n); x = np.cumsum(r); x = x[x < len(w) - 1]; return np.interp(x, np.arange(len(w)), w)
def S(name, g=1, p=1, at=0, d=None, lo=0, hi=0, cut=0, fade=0.05, rev=False):
    w = raw(name)[int(cut * SR):]; w = speed(norm(w[:int((d or 9) * SR * (max(p) if isinstance(p, tuple) else p) * 1.05)]), p)
    if d: w = w[:int(d * SR)]
    if rev: w = w[::-1]
    w = filt(w, lo, hi); k = min(len(w), int(fade * SR)); w = w.copy(); w[-k:] *= np.linspace(1, 0, k); return at, w * g
def tone(f0, f1, d, g=1, at=0, wob=0, rate=18, h=(1, .3, .12), a=.004, curve=5):
    """a rubbery twang for springs and boings"""
    t = np.arange(int(d * SR)) / SR; f = f0 * (f1 / f0) ** (t / d) * (1 + wob * np.sin(2 * np.pi * rate * t) * np.exp(-t * 3)); ph = 2 * np.pi * np.cumsum(f) / SR; w = sum(v * np.sin(ph * (i + 1)) for i, v in enumerate(h)); return at, g * w * np.exp(-t * curve / d) * np.minimum(1, t / a)
def band(notes, prog=61, bpm=140, g=1, at=0, vel=110, tail=.5):
    """a short tune on a real instrument: [(start beat, length, note or [notes]), ...]"""
    m = mido.MidiFile(ticks_per_beat=480); t = mido.MidiTrack(); m.tracks.append(t); ev = []
    for b, l, ns in notes:
        for n in (ns if isinstance(ns, list) else [ns]): ev += [(b * 480, 1, n), ((b + l) * 480 - 8, 0, n)]
    t.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(bpm))); t.append(mido.Message('program_change', program=prog, channel=9 if prog < 0 else 0) if prog >= 0 else mido.Message('program_change', program=0, channel=9)); last = 0; c = 9 if prog < 0 else 0
    for q, on, n in sorted(ev, key=lambda e: (e[0], e[1])): t.append(mido.Message('note_on' if on else 'note_off', note=n, velocity=vel if on else 0, time=int(q) - last, channel=c)); last = int(q)
    m.save(TMP + '/s.mid'); subprocess.run(['fluidsynth', '-ni', '-g', '0.8', '-r', str(SR), '-F', TMP + '/s.wav', SF, TMP + '/s.mid'], stdout=-3, stderr=-3); w = wavfile.read(TMP + '/s.wav')[1].astype(float).mean(1); L = int((max(b + l for b, l, _ in notes) * 60 / bpm + tail) * SR); w = norm(w[:L]); k = min(len(w), int(tail * SR)); w[-k:] *= np.linspace(1, 0, k) ** 1.4; return at, w * g
def mix(*layers):
    n = max(int(a * SR) + len(w) for a, w in layers); o = np.zeros(n)
    for a, w in layers: k = int(a * SR); o[k:k + len(w)] += w
    return o
r = random.Random(4); R = lambda a, b: r.uniform(a, b); P = r.choice
def nn(base, n, k=3): return f'{base}{r.randrange(n):0{k}d}'
def many(name, count, gap, g=1, p=(.9, 1.2), d=None, at=0, **k): return [S(name if isinstance(name, str) else P(name), g * R(.6, 1), R(*p), at + i * gap + R(0, gap * .5), d, **k) for i in range(count)]
soft, punch, plank, tin, wood, plate, metal, snow = [lambda b=b: nn(b, 5) for b in ('impactSoft_heavy_', 'impactPunch_medium_', 'impactPlank_medium_', 'impactTin_medium_', 'impactWood_medium_', 'impactPlate_light_', 'impactMetal_light_', 'footstep_snow_')]
squish = lambda: f'squish-{r.randrange(1, 6)}'; pop = lambda: f'pop-{r.randrange(1, 6)}'; cloth = lambda: f'cloth{r.randrange(1, 5)}'; hiss = lambda: f'hiss-{r.randrange(1, 5)}'; tap = lambda: f'switch{r.randrange(10, 20)}'

# name: (loudness in dB, number of takes, recipe)
FX = {
    # --- gadgets
    'sling': (-19, 4, lambda: mix(tone(R(210, 250), R(120, 140), .2, .8, .02, .3, 34, (1, .5, .25)), S('slap-1', .45, R(.8, 1), .02, .1), S(P(['whoosh-2', 'whoosh-5']), .9, R(.9, 1.15), .04), S(cloth(), .4, 1.5, .03, .14), S(wood(), .35, 1.5))),
    'bonk': (-19, 4, lambda: mix(S(soft(), 1, R(1.1, 1.4)), S(cloth(), .35, R(1.2, 1.5), 0, .13), S('slap-1', .22, R(.75, .95), 0, .1), *([tone(R(300, 380), R(240, 280), .16, .22, .01, .14, 26)] if r.random() < .6 else []))),
    'thump': (-17, 3, lambda: mix(S('metalPot' + str(r.randrange(1, 4)), .75, R(.55, .65), 0, .45), S('impactMetal_heavy_00' + str(r.randrange(5)), .5, R(.8, 1), 0, .4), tone(R(105, 120), 48, .26, 1.1, .01), S(soft(), .8, .7), S('whoosh-5', .6, .65, .05))),
    'splat': (-18, 4, lambda: mix(S(squish(), 1, R(.62, .8), 0, .34), S(soft(), .9, .95), S(P(['splash-4', 'squish-1']), .3, .8, .03, .2, hi=3500), tone(190, 85, .14, .4))),
    'squirt': (-21, 3, lambda: mix(S('spray-1', .55, R(.8, 1), 0, .24, hi=6500), S('drink-2', .7, R(1.1, 1.35), 0, .25), S('plastic-2', .35, 1.1, 0, .1), S(squish(), .4, 1.2, .1, .16))),
    'splotch': (-18, 4, lambda: mix(S(squish(), 1, R(.45, .58), 0, .42), S('slime_000', .7, R(.6, .8), .05, .35, hi=2600), S('bubbles-3', .6, R(.8, 1), .16, .25), tone(140, 60, .16, .6))),
    'blow': (-21, 3, lambda: mix(S('bubbles-2', 1, R(1.1, 1.35), .03, .36), S('hiss-2', .22, .7, 0, .3), S(P(['pluck_001', 'pluck_002']), .4, R(.5, .6)))),
    'trap': (-20, 3, lambda: mix(tone(R(260, 300), R(620, 700), .2, .8, 0, .08, 14), S('bubbles-5', .8, 1.4, .05, .25), S('spring-3', .25, .8, 0, .2))),
    'pop': (-20, 4, lambda: mix(S(pop(), 1, R(.95, 1.25)), S('spray-1', .18, 1.6, .02, .12), S('splash-4', .3, 1.5, .02, .12))),
    'tickle': (-22, 4, lambda: mix(S(P(['drill-1', 'drill-2', 'drill-3']), .55, R(1.1, 1.4), 0, .4, cut=.1, hi=5000, fade=.12), *many(['cloth2', 'cloth4', 'wing_flap-2'], 4, .08, .6, (1.3, 1.7), .1), *[tone(R(560, 680) * (1 + i * .06), R(820, 980), .07, .22, .06 + i * .085, .12, 30, (1, .5, .3)) for i in range(3)])),
    'beat': (-18, 3, lambda: mix(tone(120, 46, .24, 1.1, h=(1, .15)), S(soft(), .8, .8), S('clap-3', .3, 1, .13, .1), S('hiss-1', .12, 1.7, .13, .05))),
    'drop': (-15, 2, lambda: mix(tone(170, 34, .6, 1.3, h=(1, .25, .1)), S(soft(), .8, .55), S('impactPunch_heavy_002', .7, .7), S('hiss-3', .25, .7, 0, .35), S('impactMetal_heavy_001', .2, .7, .02, .3))),
    'quack': (-20, 3, lambda: mix(S('duck-1', 1, R(.9, 1.15)), *([S('duck-1', .85, R(1, 1.2), .17)] if r.random() < .7 else []), *many('chips-collide-4', 3, .06, .28, (.7, .8), .05), S('splash-4', .35, 1.1, .05, .2))),
    'bump': (-21, 3, lambda: mix(S('duck-1', .55, R(1.4, 1.7), 0, .12), S(punch(), .8, R(1.2, 1.4), 0, .15))),
    'corn': (-20, 4, lambda: mix(S(tin(), .8, R(.8, 1)), S(plate(), .25, .8, 0, .2), *many(['pop-2', 'pop-3', 'pop-5', 'pop-4'], 7, .034, .75, (1.1, 1.9)), S('frying_sizzle-4', .13, 1.1, 0, .3, cut=2))),
    'kernel': (-26, 4, lambda: mix(S(pop(), 1, R(1.5, 2)), S('impactSoft_medium_00' + str(r.randrange(5)), .6, 1.6))),
    'snow': (-20, 3, lambda: mix(S('hiss-2', .6, R(.55, .7), 0, .28), S(snow(), .7, 1.2, .02, .2), S('whoosh-5', .7, .75), S('drill-2', .12, .8, 0, .16))),
    'puff': (-20, 4, lambda: mix(S(snow(), 1, R(.75, .95), 0, .26), S(soft(), .7, 1.2))),
    'ice': (-21, 3, lambda: mix(S('ice-4', .7, R(1.1, 1.3), 0, .42), S('impactGlass_light_00' + str(r.randrange(5)), .55, R(1, 1.2), .02, .35), tone(R(1900, 2100), 2500, .35, .13, 0, 0, h=(1, .2)))),
    'coins': (-20, 3, lambda: mix(*[S(tap(), .5, .8 + i * .04, i * .045, .05) for i in range(8)], S('impactMetal_light_00' + str(r.randrange(5)), .5, .8, .1), S('cash-1', .8, 1, .34, .85), S('handleCoins', .6, R(.95, 1.1), .5, .4))),
    'swoosh': (-20, 3, lambda: mix(tone(R(150, 175), 95, .32, .8, 0, .2, 38, (1, .5, .3)), S(wood(), .7, 1.2), S('slap-1', .3, 1.2, .01, .08), S('paper-1', .4, 1.4, .05, .16), S('whoosh-4', .5, R(1.6, 1.9), .05, .3))),
    'zip': (-22, 3, lambda: mix(S(P(['paper-2', 'paper-5']), .8, 1.5, 0, .14), S('slap-1', .5, R(1.1, 1.3), 0, .1), S('impactSoft_medium_001', .7, 1.3))),
    'gum': (-22, 5, lambda: mix(S(pop(), 1, R(.72, .95)), S(tap(), .4, R(.8, 1.1), .015, .05), S('impactPlate_light_00' + str(r.randrange(5)), .16, 1.4, 0, .08), tone(R(190, 220), 150, .06, .5))),
    'gumhit': (-25, 4, lambda: mix(S('impactSoft_medium_00' + str(r.randrange(5)), 1, R(1.2, 1.6)), tone(R(420, 560), R(300, 360), .09, .35, 0, .1, 40), S('chips-collide-3', .2, 1.3))),
    'gumfull': (-20, 2, lambda: mix(S('drill-2', .8, (.7, 1.3), 0, .7, fade=.2), S('dice-shake-2', .5, 1, 0, .5), tone(130, 260, .6, .45, 0, .02, 50, (1, .7, .5, .3), .1, 1.5))),
    'yoyo': (-21, 3, lambda: mix(S('drill-2', .35, (R(1, 1.2), 1.7), 0, .4), S('whoosh-4', .7, (1.4, 1.9), 0, .4), tone(R(240, 280), R(500, 560), .4, .2, 0, .1, 30))),
    'yohit': (-20, 4, lambda: mix(S(wood(), 1, R(1.3, 1.6)), tone(R(620, 720), 560, .16, .3, 0, .05, 30), S('chips-collide-2', .3, .8))),
    'yocatch': (-22, 3, lambda: mix(S('slap-1', .8, R(.9, 1.1)), S('whoosh-4', .35, (1.8, 1.2), 0, .15), S(wood(), .5, 1.5, .01))),
    'beam': (-23, 3, lambda: mix(S(tap(), .8, .8), S('electric-1', .4, R(1.2, 1.5), .02, .3, lo=400, hi=6000, cut=R(0, 3)), tone(R(230, 260), R(330, 370), .32, .35, .02, .05, 60, (1, .6, .4, .3), .05, 2))),
    'zap': (-23, 4, lambda: mix(S('electric-1', .7, R(1.4, 1.9), 0, .13, lo=500, hi=7000, cut=R(0, 4)), S('hiss-4', .16, 1.5, 0, .09), tone(R(700, 900), 500, .1, .2, 0, .3, 70))),
    'jet': (-20, 3, lambda: mix(S('pop-1', .6, .9, 0, .15), S('spray-2', .65, R(.8, .95), .04, .55, hi=8000, fade=.2), S('splash-2', .4, .8, .06, .4), S('bubbles-2', .3, 1.5, .3, .3))),
    'foam': (-23, 3, lambda: mix(S('splash-4', .8, R(1, 1.3), 0, .2), S('hiss-1', .25, 1.4, 0, .2))),
    'yank': (-17, 3, lambda: mix(S('pop-4', .9, .6), S('impactSoft_heavy_002', .9, .8), S('spring-5', .6, R(1, 1.2), .02, .5), S('whoosh-5', .8, .7, .03), *[S(tap(), .4, 1.3 - i * .03, .08 + i * .026, .04) for i in range(10)])),
    'plop': (-17, 3, lambda: mix(S('pop-4', 1, R(.55, .7)), S(squish(), .7, .7, .02, .2), S('drink-4', .5, .8, .05, .22), tone(R(260, 300), 130, .13, .7))),
    'reel': (-21, 3, lambda: mix(*[S(tap(), .7, 1 + i * .05, i * .042, .05) for i in range(9)], S('chain-3', .25, 1, 0, .4), tone(180, 420, .4, .35, 0, .05, 30))),
    'ring': (-23, 3, lambda: mix(S('phone_ring-3', .6, R(1, 1.15), 0, .4), S(tin(), .7, 1.2), S(tin(), .5, 1.4, .12), tone(R(480, 520), 640, .25, .2, .03, .08, 40))),
    'load': (-28, 4, lambda: mix(S(tap(), .7, R(.8, 1)), S('lever-2', .5, R(.8, 1.1), .06), S(wood(), .3, 1.5, .06))),
    # --- the burglars, the pillows and the house
    'dog': (-19, 3, lambda: mix(S('dog-1', 1, R(1, 1.15)), S('dog-3', .9, R(1, 1.15), .22), S(P(['dog-1', 'dog-2']), .9, R(1.05, 1.2), .5))),
    'cocoa': (-20, 1, lambda: mix(S('pour-2', .5, 1.4, 0, .5, fade=.2), S('impactGlass_light_001', .35, .9, .42, .3), S('drink-3', .6, 1, .55, .4), band([(0, .5, 72), (.5, .5, 76), (1, 1, 79)], 11, 180, .5, .3))),
    'flump': (-16, 2, lambda: mix(S(soft(), 1, .5), S('cloth3', .8, .6, .02, .6), S('cloth1', .7, .7, .1, .6), S('wing_flap-2', .4, .6, .15, .5), tone(95, 42, .4, .9))),
    'ko': (-20, 4, lambda: mix(tone(R(300, 340), R(900, 1100), .22, .45, 0, .06, 20), S('whoosh-4', .6, (1.3, 1.9), .03, .3), *many(['chips-collide-1', 'impactSoft_medium_000'], 5, .055, .35, (1, 1.5), .05, .1), S('spring-3', .4, R(.9, 1.1)))),
    'leak': (-17, 2, lambda: mix(S('cloth3', .7, .8, 0, .3), S('gasp-1', .5, 1.4, .05, .3), band([(0, .5, 63), (.5, .5, 60), (1, 1, 56)], 57, 200, .8, .08))),
    'build': (-18, 3, lambda: mix(S('scratch_005', .7, .8, 0, .22), S('hammer-1', .8, R(.9, 1.1), .24), S('hammer-2', .8, R(.9, 1.1), .38), S(plank(), .7, .9, .5), band([(0, .4, 76), (.4, .7, 83)], 9, 200, .35, .52, 100, .4))),
    'upgrade': (-18, 2, lambda: mix(S('drill-2', .5, R(.95, 1.1), 0, .28), S('reload-3', .7, 1, .27), S('scratch_004', .5, .9, .32, .2), band([(0, .35, 72), (.35, .35, 76), (.7, .35, 79), (1.05, .9, 84)], 9, 210, .6, .3, 110, .6), band([(0, .8, [60, 64, 67, 72])], 61, 210, .45, .6))),
    'sell': (-20, 2, lambda: mix(S('scratch_004', .8, .7, 0, .25), S(plank(), .8, .8, .16), S('handleCoins2', .6, 1, .24), S('cash-1', .4, 1.1, .3, .4))),
    'wave': (-17, 2, lambda: mix(band([(0, .5, [52, 59, 64]), (.75, .25, [52, 59, 64]), (1, 1.2, [55, 62, 67])], 61, 158, 1), band([(0, .5, 40), (.5, .25, 40), (.75, .25, 40), (1, 1, 40)], 47, 158, .6), S('doorbell-1', .2, .9))),
    'clear': (-18, 2, lambda: mix(band([(0, .33, 67), (.33, .33, 71), (.66, .33, 74), (1, 1.2, [71, 74, 79])], 56, 170, .9), band([(1, 1.2, [79, 83, 86])], 9, 170, .4), S('clap-3', .3, 1, .36), S('tambourine-1', .4, 1, .36))),
    'boss': (-15, 1, lambda: mix(band([(0, .5, [40, 47, 52]), (.5, .5, [40, 47, 52]), (1, .5, [40, 47, 52]), (1.5, 2, [36, 48, 55, 60])], 61, 132, 1), band([(i * .25, .25, 40) for i in range(6)] + [(1.5, 2, 36)], 47, 132, .9), S('impactBell_heavy_000', .4, .6, .68, 1))),
    'dash': (-22, 3, lambda: mix(S('whoosh-4', 1, (1.2, 1.8), 0, .3), *many('chips-collide-4', 4, .05, .3, (.6, .9), .05))),
    'poof': (-20, 3, lambda: mix(S('pop-1', .7, .6), S(hiss(), .5, .6, .01, .32, hi=5000), S('cloth1', .6, .9, 0, .25))),
    'phase': (-16, 1, lambda: mix(S('impactBell_heavy_001', .6, .7, 0, .8), band([(0, .4, [51, 57, 63]), (.5, 1.2, [50, 56, 62])], 61, 150, 1), S('drill-1', .25, .7, 0, .5))),
    'jam': (-19, 2, lambda: mix(S('spring-1', .7, .9, 0, .5), S(tin(), .8, .7), S('impactMetal_light_002', .5, .8, .08, .3), S('drill-3', .25, (1.1, .5), .1, .4))),
    'spook': (-19, 2, lambda: mix(tone(420, 820, .5, .5, 0, .12, 9, (1, .1)), S('gasp-1', .5, 1.2, .1), S('whoosh-4', .4, .9, 0, .5))),
    'early': (-19, 1, lambda: mix(S('cash-1', .6, 1.2, 0, .5), band([(0, .3, 76), (.3, .3, 79), (.6, .8, 84)], 9, 200, .7))),
    'dig': (-20, 3, lambda: mix(S('dig-1', .8, .8), *many(['footstep_snow_001', 'impactSoft_medium_003'], 4, .09, .8, (.7, .9), .1))),
    'heal': (-23, 2, lambda: mix(band([(0, .3, 79), (.3, .3, 83), (.6, .6, 86)], 8, 200, .9), S('drink-3', .3, 1.2, 0, .25))),
    'award': (-17, 1, lambda: mix(band([(0, .25, [67, 72]), (.25, .25, [67, 72]), (.5, .25, [67, 72]), (.75, .75, [68, 72, 75]), (1.5, .75, [70, 74, 77]), (2.25, 1.6, [72, 76, 79, 84])], 61, 170, 1), band([(2.25, 1.5, [84, 88, 91])], 9, 170, .5), S('zipper-1', .3, 1.6, 0, .3))),
    'win': (-16, 1, lambda: mix(band([(0, .5, [64, 71]), (.5, .5, [67, 71]), (1, .75, [67, 71, 76]), (1.75, .25, [66, 69, 74]), (2, .75, [67, 72, 76]), (2.75, .25, [66, 69, 74]), (3, 2, [67, 71, 74, 79])], 61, 150, 1), band([(i * .25, .25, 43) for i in range(12)] + [(3, 2, 43)], 47, 150, .6), band([(3, 2, [79, 83, 86, 91])], 9, 150, .4), S('firework-1', .2, 1, 1.2, 1))),
    'lose': (-18, 1, lambda: mix(band([(0, .75, 59), (.75, .75, 58), (1.5, .75, 57), (2.25, 2, 56)], 57, 130, 1), S('cloth3', .5, .5, 1.1, .5))),
    'stamp': (-17, 2, lambda: mix(S('paper-4', .4, 1), S(plank(), 1, .7, .1), S(soft(), .8, .8, .1))),
    'click': (-25, 3, lambda: mix(S(tap(), .8, R(.9, 1.1)), S('impactWood_light_00' + str(r.randrange(5)), .8, 1.2))),
    'no': (-23, 1, lambda: mix(S(wood(), .9, .9), S(wood(), .8, .7, .1), tone(170, 120, .16, .4))),
    'page': (-24, 2, lambda: mix(S(P(['paper-1', 'paper-4']), 1, R(.95, 1.1), 0, .35))),
    'talk': (-31, 5, lambda: mix(S(f'typewriter-{r.randrange(1, 6)}', .7, R(.9, 1.2), 0, .06), S('impactWood_light_00' + str(r.randrange(5)), .4, R(1.3, 1.6)))),
}
def loudest(w):  # loudest 80 ms, a fair guess at how loud it feels
    k = int(.08 * SR); w = filt(w, 180); c = np.cumsum(np.r_[0, w ** 2]); return 10 * np.log10(((c[k:] - c[:-k]).max() if len(w) > k else c[-1]) / k + 1e-12)
if __name__ == '__main__':
    out, size, only = {}, 0, sys.argv[2:]
    for k, (db, n, fn) in FX.items():
        out[k] = []
        for i in range(n):
            w = fn(); w = filt(w, 45) * 10 ** ((db - loudest(w)) / 20); w = np.tanh(w * 1.1) / 1.1; e = np.abs(w); last = len(e) - np.argmax(e[::-1] > .003); w = w[:min(len(w), last + 400)]; w[-300:] *= np.linspace(1, 0, 300)
            wavfile.write(f'{TMP}/fx.wav', SR, (w * 32767).clip(-32768, 32767).astype(np.int16)); d = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'{TMP}/fx.wav', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '56k', '-f', 'mp3', '-'], capture_output=True).stdout; size += len(d); out[k].append(base64.b64encode(d).decode())
            print(k, i, f'{len(w)/SR:.2f}s peak {np.abs(w).max():.2f} loud {loudest(w):.1f}')
    open(ROOT + '/js/data/sounds.js', 'w').write('/* SOUNDS: the Garage Built sound pack, stored as text so it works offline. Made by tools/make_sounds.py */\n(function (OPF) {\n  OPF.SOUNDS = ' + json.dumps(out).replace('], "', '],\n"') + ';\n})(window.OPF = window.OPF || {});\n'); print('total KB', size // 1024)
