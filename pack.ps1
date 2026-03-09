# pack.ps1 - Create zip package ready for web-to-apk converters
# Usage: Open PowerShell in project root and run: .\pack.ps1 -Out zipname.zip
param(
  [string]$Out = "contentvault_app.zip"
)

$required = @("index.html","manifest.json","service-worker.js","style.css","script.js")
foreach($r in $required){ if(-not (Test-Path $r)){ Write-Error "Missing required file: $r"; exit 1 } }

# ensure assets folder exists
if(-not (Test-Path assets)){ New-Item -ItemType Directory -Path assets | Out-Null }

# include images and php and uploads
$files = Get-ChildItem -File -Recurse | Where-Object { $_.FullName -notmatch "\.git" } | ForEach-Object { $_.FullName }

# create zip
if(Test-Path $Out){ Remove-Item $Out }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory((Get-Location).Path, (Join-Path (Get-Location) $Out))
Write-Host "Created $Out in the current folder."