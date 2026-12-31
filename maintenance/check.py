"""Run with Python 3.9+ from any directory. Only the standard library is used."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / 'ui-design' / 'references'
ROLES = set('canvas surface selected ink muted line control primary on-primary primary-hover primary-pressed accent focus nav on-nav nav-accent'.split())
BACKS = 'canvas surface selected'.split()
STATES = 'success warning danger info disabled'.split()
HEX = re.compile('#[0-9a-fA-F]{6}')
ERRORS = []
counts = {'base': 0, 'dark': 0, 'status': 0}


def check(ok, message):
    if not ok:
        ERRORS.append(message)


def blocks(file, attribute):
    raw = (REF / file).read_text(encoding='utf-8')
    raw = re.sub(r'/\*.*?\*/', '', raw, flags=re.S)
    found = re.findall(r'\[' + attribute + r'="([^"]+)"\]\s*\{([^{}]*)\}', raw)
    result = {}
    for name, body in found:
        check(name not in result, f'{name}: duplicate selector')
        values = {}
        for part in body.split(';'):
            if not part.strip():
                continue
            key, sep, val = part.strip().partition(':')
            if key == 'color-scheme' and attribute == 'data-scheme':
                check(val.strip() == name, f'{name}: native color scheme mismatch')
                continue
            if not sep or not key.startswith('--'):
                ERRORS.append(f'{name}: malformed property {key}')
                continue
            key = key[2:].strip()
            check(key not in values, f'{name}: duplicate {key}')
            values[key] = val.strip()
        result[name] = values
    return result


def lum(color):
    def linear(v):
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    channels = [linear(int(color[i:i+2], 16) / 255) for i in (1, 3, 5)]
    return sum(a*b for a, b in zip(channels, (0.2126, 0.7152, 0.0722))) + 0.05


def pair(label, values, fg, bg, minimum, group):
    if any(not HEX.fullmatch(values.get(k, '')) for k in (fg, bg)):
        ERRORS.append(f'{label}: {fg}/{bg} missing or invalid hex (requires {minimum}:1)')
        return
    a, b = lum(values[fg]), lum(values[bg])
    ratio = max(a, b) / min(a, b)
    counts[group] += 1
    check(ratio >= minimum, f'{label}: {fg}/{bg} contrast {ratio:.4f}:1 below {minimum}:1')


def suite(label, v, group):
    for bg in BACKS:
        for fg in ('ink', 'muted', 'accent', 'primary', 'primary-hover', 'primary-pressed'):
            pair(label, v, fg, bg, 4.5, group)
        for fg in ('control', 'focus'):
            pair(label, v, fg, bg, 3, group)
    for bg in ('primary', 'primary-hover', 'primary-pressed'):
        pair(label, v, 'on-primary', bg, 4.5, group)
    for fg in ('on-nav', 'nav-accent'):
        pair(label, v, fg, 'nav', 4.5, group)


def main():
    palettes = blocks('palettes.css', 'data-ui')
    schemes = blocks('surfaces.css', 'data-scheme')
    js = (REF / 'gallery.js').read_text(encoding='utf-8')
    gallery = json.JSONDecoder().raw_decode(js.split('const palettes=', 1)[1].lstrip())[0]
    index = (REF / 'palettes.md').read_text(encoding='utf-8')
    order = re.findall(r'^\| ' + chr(96) + r'([a-z-]+)' + chr(96) + ' ', index, re.M)
    check(len(palettes) == 22, 'expected 22 unique themes')
    check(list(palettes) == order == [item[0] for item in gallery], 'CSS, gallery and index IDs or order differ')
    check(set(schemes) == {'light', 'dark'}, 'missing light/dark scheme')
    for name, values in schemes.items():
        for key in STATES:
            pair(name, values, key, key + '-bg', 4.5, 'status')
        check(bool(re.fullmatch(r'rgb\(\d+ \d+ \d+ / \d+%\)', values.get('overlay', ''))), name + ': invalid overlay')
    for theme, cn, en in gallery:
        check(f'{cn} / {en}' in index, f'{theme}: index names differ')
    for theme, values in palettes.items():
        check(set(values) == ROLES, f'{theme}: missing or extra variables {set(values) ^ ROLES}')
        for key, value in values.items():
            check(HEX.fullmatch(value), f'{theme}: invalid hex for {key}')
        suite(theme, values, 'base')
        dark = values.copy()
        for key, value in schemes.get('dark', {}).items():
            if key in ROLES:
                alias = re.fullmatch(r'var\(--([\w-]+)\)', value)
                dark[key] = values.get(alias[1], '') if alias else value
        suite(theme + '/dark', dark, 'dark')
    for doc in ROOT.rglob('*.md'):
        if any(s in doc.parts for s in ['node_modules', '.git']):
            continue
        for link in re.findall(r'\]\(([^)]+)\)', doc.read_text(encoding='utf-8')):
            if not link.startswith(('https:', 'http:', '#')):
                check((doc.parent / link.split('#')[0]).is_file(), f'{doc.name}: broken {link}')
    print(f'{len(palettes)} palettes, {sum(map(len,palettes.values()))} variables, contrast checks {counts}')
    if ERRORS:
        raise SystemExit('\n'.join(ERRORS))
    print('OK')


if __name__ == '__main__':
    main()
