"""Offline checks and optional archive creation. No package installs or host launches."""
import argparse
import csv
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'ui-design'
PORT = ROOT / 'portable'
FILES = (PORT / 'files.txt').read_text(encoding='utf-8').splitlines()
with (PORT / 'targets.tsv').open(encoding='utf-8', newline='') as stream:
    TARGETS = list(csv.DictReader(stream, delimiter='\t'))


def need(value, why):
    if not value:
        raise SystemExit(why)


def verify_tree(folder):
    actual = {f.relative_to(folder).as_posix() for f in folder.rglob('*') if f.is_file()}
    need(actual == set(FILES), f'File set mismatch: {folder} {actual ^ set(FILES)}')
    for name in FILES:
        need(not (folder/name).is_symlink(), 'Unexpected link: '+name)
        need((folder/name).read_bytes() == (SKILL/name).read_bytes(), 'Mismatch: '+name)


def check():
    need(len(FILES) == len(set(FILES)) and FILES[-1] == 'SKILL.md', 'Invalid file order')
    need(all(re.fullmatch(r'LICENSE|SKILL\.md|agents/openai\.yaml|references/[a-z0-9-]+\.(md|js|css|html)', n) for n in FILES), 'Unsafe path')
    verify_tree(SKILL)
    need((SKILL/'LICENSE').read_bytes() == (ROOT/'LICENSE').read_bytes(), 'License mismatch')
    text = (SKILL/'SKILL.md').read_text(encoding='utf-8')
    need(text.startswith('---\nname: ui-design\n') and 'version: "4.0.0"' in text, 'Skill metadata')
    need('Universal UI Design 4.0.0' in (SKILL/'references/preview.html').read_text(encoding='utf-8'), 'Gallery version')
    need(len(TARGETS) == len({t['id'] for t in TARGETS}), 'Duplicate target')
    for t in TARGETS:
        need(re.fullmatch('[a-z0-9-]+', t['id']) and t['source'].startswith('https://'), str(t))
        for key in ('project','user'):
            need(re.fullmatch(r'-|\.[a-z0-9-]+/(?:[a-z0-9-]+/)?skills', t[key]), str(t))
    js = (SKILL/'references/personal.js').read_text(encoding='utf-8')
    for lang in ('en', 'zh'):
        prompt = (PORT/f'prompt.{lang}.md').read_text(encoding='utf-8').strip()
        need(json.dumps(prompt, ensure_ascii=False) in js and 'references/' not in prompt, 'Prompt mismatch: '+lang)
    for name in ['ui-design.mdc','continue.md','ui-design.instructions.md']:
        need((PORT/name).read_text(encoding='utf-8').endswith((PORT/'RULES.md').read_text(encoding='utf-8')), 'Rule mismatch: '+name)
    print(f'OK: {len(TARGETS)} profiles, {len(FILES)} skill files, prompts and rules')


def archive(out):
    # Explicit allowlist, one folder, reproducible timestamps and regular files.
    with zipfile.ZipFile(out, 'x') as z:
        for name in FILES:
            item = zipfile.ZipInfo('ui-design/'+name, date_time=(2020,1,1,0,0,0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            z.writestr(item, (SKILL/name).read_bytes(), compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(out) as z:
        need(z.testzip() is None and z.namelist() == ['ui-design/'+n for n in FILES], 'Archive layout')
        for name in FILES:
            need(z.read('ui-design/'+name) == (SKILL/name).read_bytes(), name)
    print('Verified archive:', out)


def run(shell, ident, project, action='', fail=False, user=False):
    home = project if user else project.parent / 'runner'
    home.mkdir(exist_ok=True)
    env = dict(os.environ, HOME=str(home), USERPROFILE=str(home), CODEX_HOME=str(home))
    if shell == 'sh':
        cmd = [env.get('UI_DESIGN_SH', 'sh'), 'portable/install.sh', ident]
        cmd += ['--user'] if user else ['--project', str(project)]
        if action:
            cmd += ['--'+action]
    else:
        cmd = [env.get('UI_DESIGN_PS', 'pwsh'), '-NoProfile', '-File', 'portable/install.ps1','-Target',ident]
        cmd += ['-User'] if user else ['-Project', str(project)]
        if action:
            cmd += ['-'+action.title().replace('-', '')]
    result = subprocess.run(cmd, cwd=ROOT, env=env, capture_output=True, timeout=60)
    need(bool(result.returncode) == fail, f'{cmd}: {result.stderr[-400:]}')
    return result.stdout.decode(errors='replace').replace('\\','/')


def exercise(shell):
    with tempfile.TemporaryDirectory(prefix='ui-skill-check-') as tmp:
        base = Path(tmp).resolve()
        for t in TARGETS:
            test = base / ('work space '+t['id'])
            test.mkdir()
            # Never write into a real home directory.
            user_path = t['user']
            # Windows PowerShell can create startup cache files in USERPROFILE/AppData.
            profile = base / ('user profile '+t['id'])
            profile.mkdir()
            preview = run(shell,t['id'],profile,'dry-run',user=True,fail=user_path=='-')
            if user_path != '-':
                if t['id']=='codex':
                    user_path='skills'
                need('/'+profile.name+'/'+user_path+'/ui-design' in preview, 'User route: '+t['id']+' '+preview)
            cache = {'AppData'} if os.name == 'nt' and shell == 'ps' else set()
            need({p.name for p in profile.iterdir()} <= cache, 'User preview made changes')
            if t['project']=='-':
                run(shell,t['id'],test,'dry-run',fail=True)
                continue
            run(shell,t['id'],test)
            verify_tree(test / t['project'] / 'ui-design')
        test=base/'work space shared'
        run(shell,'shared',test,'check')
        run(shell,'shared',test)
        existing=test/'.agents/skills/ui-design/SKILL.md'
        existing.write_text('local change', encoding='utf-8')
        run(shell,'shared',test,fail=True)
        need(existing.read_text()=='local change','Local edits lost')
        empty=base/'empty'
        empty.mkdir()
        run(shell,'shared',empty,'check',fail=True)
        run(shell,'bad-host',empty,fail=True)
        run(shell,'claude',empty,'dry-run')
        need(not list(empty.iterdir()),'Check or dry run wrote to disk')
        print(shell, 'OK: project copies, user previews, unsupported scopes, idempotence and conflict protection')


if __name__ == '__main__':
    args=argparse.ArgumentParser(description=__doc__)
    args.add_argument('--zip', type=Path, metavar='NEW_FILE')
    args.add_argument('--test', choices=['sh','ps'], action='append', default=[])
    options=args.parse_args()
    check()
    if options.zip:
        archive(options.zip)
    for name in options.test:
        exercise(name)
