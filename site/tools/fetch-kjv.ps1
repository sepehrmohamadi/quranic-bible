# Downloads the public-domain King James Version from bolls.life as its bulk
# KJV.zip (same sanctioned static-translation endpoint as the Van Dyke SVD.zip;
# reachable directly — eBible.org's USFM alternative would need the local proxy
# client running).
# Output: .bible-sources/archives/bolls-kjv.zip (+ extracted .bible-sources/kjv/KJV.json)
# Invoke-WebRequest honors the Windows system proxy automatically when one is set.
$ErrorActionPreference = 'Stop'

$archives = Join-Path $PSScriptRoot '..\..\.bible-sources\archives'
$zipPath  = Join-Path $archives 'bolls-kjv.zip'
$destDir  = Join-Path $PSScriptRoot '..\..\.bible-sources\kjv'
$url      = 'https://bolls.life/static/translations/KJV.zip'

if (-not (Test-Path $archives)) { New-Item -ItemType Directory -Path $archives | Out-Null }

Write-Host "Downloading $url"
Invoke-WebRequest -Uri $url -OutFile $zipPath -TimeoutSec 180
$len = (Get-Item $zipPath).Length
Write-Host "Downloaded $len bytes"
if ($len -lt 50000) { throw "File too small ($len bytes) - likely an error page" }

# verify ZIP magic bytes (PK\x03\x04) before trusting the container
$fs = [System.IO.File]::OpenRead($zipPath)
$magic = New-Object byte[] 4
[void]$fs.Read($magic, 0, 4)
$fs.Close()
if ($magic[0] -ne 0x50 -or $magic[1] -ne 0x4B) { throw "Not a ZIP file (bad magic bytes)" }
Write-Host "ZIP magic bytes OK"

New-Item -ItemType Directory -Path $destDir -Force | Out-Null
Expand-Archive -Path $zipPath -DestinationPath $destDir -Force
Write-Host "--- extracted files ---"
Get-ChildItem $destDir -Recurse -File | ForEach-Object { Write-Host $_.FullName.Replace($destDir, '') "  ($($_.Length) bytes)" }
Write-Host "Done — build-data.mjs picks it up as en.kjv (66-book canon only)."
