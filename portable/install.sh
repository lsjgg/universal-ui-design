#!/bin/sh
# POSIX shell. Use an extracted release or LF checkout. No network or profile edits.
set -eu
unset CDPATH
die() { printf '%s\n' "$*" >&2; exit 1; }
tools=$(cd -P "$(dirname "$0")" && pwd)
src=$(cd -P "$tools/../ui-design" && pwd)
usage='Usage: sh portable/install.sh ID (--project DIR | --user) [--dry-run | --check]'
[ "$#" -gt 0 ] || die "$usage"
if [ "$1" = --list ]; then cut -f 1-4 "$tools/targets.tsv"; exit 0; fi
id=$1; shift
case "$id" in ''|*[!a-z0-9-]*) die "Invalid target" ;; esac
[ "$#" -gt 0 ] || die "$usage"
case "$1" in
  --project) [ "$#" -ge 2 ] || die "$usage"; base=$2; col=2; shift 2 ;;
  --user) base=$HOME; col=3; shift ;;
  *) die "$usage" ;;
esac
[ "$#" -le 1 ] || die "$usage"
action=install
if [ "$#" = 1 ]; then
  case "$1" in --dry-run|--check) action=$1 ;; *) die "$usage" ;; esac
fi
route=$(awk -F '\t' -v k="$id" -v c="$col" 'NR>1 && $1==k {print $c;n++} END{if(n!=1)exit 1}' "$tools/targets.tsv") || die "Unknown target: $id"
if [ "$col" = 3 ] && [ "$id" = codex ] && [ -n "${CODEX_HOME:-}" ]; then
  base=$CODEX_HOME; route=skills
fi
printf '%s\n' "$route" | grep -Eq '^(\.[a-z0-9-]+/([a-z0-9-]+/)?)?skills$' || die "Unsupported scope: $id"
[ -d "$base" ] || die "Choose an existing directory: $base"
case "$base" in -*) base=./$base ;; esac
dest=$(cd -P "$base" && pwd)
oldIFS=$IFS; IFS=/
for part in $route ui-design; do
  dest=$dest/$part
  if [ -L "$dest" ] || { [ -e "$dest" ] && [ ! -d "$dest" ]; }; then die "Not a plain directory: $dest"; fi
done
IFS=$oldIFS
case "$dest" in "$src"/*) die 'Choose a destination outside the source skill.' ;; esac
manifest=$(awk '
  { sub(/\r$/, "") }
  !/^(LICENSE|SKILL\.md|agents\/openai\.yaml|references\/[a-z0-9-]+\.(md|css|js|html))$/ || seen[$0]++ { bad=1 }
  { print }
  END { if (bad || $0!="SKILL.md" || !seen["agents/openai.yaml"] || !seen["LICENSE"]) exit 1 }
' "$tools/files.txt") || die 'Invalid package list'
set --
while IFS= read -r item; do
  [ -f "$src/$item" ] && [ ! -L "$src/$item" ] || die "Invalid source: $item"
  case "$item" in references/*) set -- "$@" "$src/$item" ;; esac
done <<EOF
$manifest
EOF
[ "$#" -gt 0 ] || die 'Missing reference files'
printf '%s -> %s\n' "$id" "$dest"
if [ "$action" = --check ] || [ -d "$dest" ]; then
  printf '%s\n' "$manifest" | while IFS= read -r item; do
    [ -f "$dest/$item" ] && cmp -s "$src/$item" "$dest/$item" || die "Missing or different: $item. No overwrite. Back up and merge any customizations."
  done
  echo 'Managed files match. No changes.'
  exit 0
fi
if [ "$action" = --dry-run ]; then echo 'Dry run. No changes.'; exit 0; fi
mkdir -p "$(dirname "$dest")"
mkdir "$dest"
mkdir "$dest/agents" "$dest/references"
cp "$@" "$dest/references/"
cp "$src/agents/openai.yaml" "$dest/agents/"
cp "$src/LICENSE" "$dest/"
cp "$src/SKILL.md" "$dest/"
echo 'Installed ui-design. Refresh skills or reopen your client.'
