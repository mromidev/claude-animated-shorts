# Launch detached: Start-Process powershell -ArgumentList "-File render.ps1" -RedirectStandardOutput render.log
Set-Location $PSScriptRoot
$out = "out/" + (Split-Path $PSScriptRoot -Leaf)
$env:TMP = "$PSScriptRoot/out/tmp"; $env:TEMP = $env:TMP
New-Item -ItemType Directory -Force $env:TMP, $out | Out-Null
& node node_modules/@remotion/cli/remotion-cli.js render src/index.ts ShortVideo "$out/video.mp4" --scale 1.3333333333333333 --codec h264 --crf 18 --pixel-format yuv420p --gl angle --browser-executable "C:/Program Files/Google/Chrome/Application/chrome.exe" --concurrency 4 --log info
"EXIT $LASTEXITCODE" | Out-File -Encoding utf8 "$out/render.done"
