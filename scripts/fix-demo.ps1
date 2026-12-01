$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
git switch fix/internal-link
if ($LASTEXITCODE -ne 0) { throw 'Branch not found' }
$p='checkout.html'; $s=Get-Content $p -Raw
if (-not $s.Contains('href="missing.html"')) { throw 'Expected demonstration link not found' }
[IO.File]::WriteAllText((Join-Path (Get-Location) $p),$s.Replace('href="missing.html"','href="cars.html"'))
git add $p
git commit -m 'fix: restore valid checkout navigation'
if ($LASTEXITCODE -ne 0) { throw 'Commit failed' }
git push
