# Windows PowerShell 5.1+ or PowerShell Core. Explicit scope, no network or profile edits.
[CmdletBinding()]
param(
  [Parameter(Position=0)][string]$Target,
  [string]$Project, [switch]$User, [switch]$List,
  [switch]$DryRun, [switch]$Check
)
$ErrorActionPreference = 'Stop'
$registry = Import-Csv -LiteralPath (Join-Path $PSScriptRoot 'targets.tsv') -Delimiter ([char]9)
if ($List) { $registry | Select-Object id,project,user,product | Format-Table -AutoSize; return }
if (!$Target -or ([bool]$User -eq [bool]$Project) -or ($DryRun -and $Check)) {
  throw 'Usage: install.ps1 -Target ID (-Project DIR | -User) [-DryRun | -Check]. Use -List for hosts.'
}
$rows = @($registry | Where-Object { $_.id -ceq $Target })
if ($rows.Count -ne 1) { throw "Unknown target: $Target" }
if ($User) { $base = $HOME; $route = $rows[0].user }
else { $base = $Project; $route = $rows[0].project }
if ($User -and $Target -ceq 'codex' -and $env:CODEX_HOME) {
  $base = $env:CODEX_HOME
  $route = 'skills'
}
if ($route -notmatch '^(?:\.[a-z0-9-]+/(?:[a-z0-9-]+/)?)?skills$') {
  throw "Unsupported scope or directory for $Target"
}
$baseDir = Get-Item -LiteralPath $base -Force
if (!$baseDir.PSIsContainer -or $baseDir.PSProvider.Name -ne 'FileSystem') { throw 'Choose an existing directory.' }
$dest = $baseDir.FullName
$source = Join-Path (Split-Path -Parent $PSScriptRoot) 'ui-design'
foreach ($part in @($route.Split('/')) + @('ui-design')) {
  $dest = Join-Path $dest $part
  $existing = Get-Item -LiteralPath $dest -Force -ErrorAction SilentlyContinue
  if ($existing -and (!$existing.PSIsContainer -or ($existing.Attributes -band [IO.FileAttributes]::ReparsePoint))) {
    throw "Not a plain directory: $dest"
  }
}
if ($dest.StartsWith($source + [IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)) {
  throw 'Choose a destination outside the source skill.'
}
$files = @(Get-Content -LiteralPath (Join-Path $PSScriptRoot 'files.txt') -Encoding UTF8)
if (!$files.Count -or $files[-1] -cne 'SKILL.md') { throw 'Incomplete file list' }
foreach ($file in $files) {
  if ($file -cnotmatch '^(SKILL\.md|LICENSE|agents/openai\.yaml|references/[a-z0-9-]+\.(md|css|js|html))$') {
    throw 'Invalid package entry'
  }
  $inputFile = Get-Item -LiteralPath (Join-Path $source $file) -Force
  if ($inputFile.PSIsContainer -or ($inputFile.Attributes -band [IO.FileAttributes]::ReparsePoint)) { throw "Invalid source: $file" }
}
Write-Output "$Target -> $dest"
if ($Check -or (Test-Path -LiteralPath $dest)) {
  foreach ($file in $files) {
    $candidate = Join-Path $dest $file
    if (!(Test-Path -LiteralPath $candidate -PathType Leaf) -or
        (Get-FileHash -LiteralPath (Join-Path $source $file)).Hash -ne (Get-FileHash -LiteralPath $candidate).Hash) {
      throw "Missing or different: $candidate. No overwrite. Back up and merge any customizations."
    }
  }
  Write-Output 'Managed files match. No changes.'
  return
}
if ($DryRun) { Write-Output 'Dry run. No changes.'; return }
[void][IO.Directory]::CreateDirectory((Split-Path -Parent $dest))
[void](New-Item -ItemType Directory -Path $dest)
foreach ($dir in 'agents','references') { [void][IO.Directory]::CreateDirectory((Join-Path $dest $dir)) }
foreach ($file in $files) {
  [IO.File]::Copy((Join-Path $source $file),(Join-Path $dest $file),$false)
}
Write-Output 'Installed ui-design. Refresh skills or reopen your client.'
