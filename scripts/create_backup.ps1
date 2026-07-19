if (!(Test-Path backups)){ New-Item -ItemType Directory -Path backups | Out-Null }
$ts = Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'
$zip = "backups/backup_$ts.zip"
# collect items excluding backups and .git
$items = Get-ChildItem -Path . -Force | Where-Object { $_.Name -ne 'backups' -and $_.Name -ne '.git' }
$paths = $items | ForEach-Object { $_.FullName }
Compress-Archive -Path $paths -DestinationPath $zip -Force
Write-Output "Created $zip"
# modified and untracked files
$modified = git ls-files -m 2>$null
$untracked = git ls-files --others --exclude-standard 2>$null
$ud = "backups/uncommitted_$ts"
if ($modified -or $untracked) {
  New-Item -ItemType Directory -Path $ud | Out-Null
  foreach ($f in $modified + $untracked) {
    if ([string]::IsNullOrWhiteSpace($f)) { continue }
    $destDir = Join-Path $ud (Split-Path -Path $f -Parent)
    if ($destDir -ne '') { New-Item -ItemType Directory -Path $destDir -Force | Out-Null }
    Copy-Item -Path $f -Destination (Join-Path $ud $f) -Force
  }
  Write-Output "Copied uncommitted files to $ud"
} else {
  Write-Output "No uncommitted files found."
}

git status --porcelain
