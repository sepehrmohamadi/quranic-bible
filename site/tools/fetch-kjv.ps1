# Downloads the public-domain King James Version in USFM format from eBible.org.
# Output: .bible-sources/archives/eng-kjv_usfm.zip (+ extracted eng-kjv-usfm/ folder)
# Invoke-WebRequest honors the Windows system proxy automatically (node fetch does not).
$ErrorActionPreference = 'Stop'

$archives = Join-Path $PSScriptRoot '..\..\.bible-sources\archives'
$zipPath  = Join-Path $archives 'eng-kjv_usfm.zip'
$destDir  = Join-Path $archives 'eng-kjv-usfm'

$urls = @(
  'https://ebible.org/Scriptures/eng-kjv_usfm.zip',
  'https://ebible.org/Scriptures/eng-kjv1994_usfm.zip'
)

if (-not (Test-Path $archives)) { New-Item -ItemType Directory -Path $archives | Out-Null }

$downloaded = $false
foreach ($url in $urls) {
  try {
    Write-Host "Trying $url"
    Invoke-WebRequest -Uri $url -OutFile $zipPath -TimeoutSec 120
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
    $downloaded = $true
    break
  } catch {
    Write-Host "FAILED: $($_.Exception.Message)"
  }
}
if (-not $downloaded) { Write-Host 'ERROR: no mirror worked'; exit 1 }

if (Test-Path $destDir) { Remove-Item $destDir -Recurse -Force }
Expand-Archive -Path $zipPath -DestinationPath $destDir -Force
Write-Host "--- extracted files ---"
Get-ChildItem $destDir -Recurse -File | Select-Object -First 80 | ForEach-Object { Write-Host $_.FullName.Replace($destDir, '') "  ($($_.Length) bytes)" }
