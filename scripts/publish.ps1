param([string]$Repository = 'car-rental-ci-cd-assignment')
$ErrorActionPreference = 'Stop'
function Run { param([string]$Exe, [Parameter(ValueFromRemainingArguments=$true)][string[]]$Arguments) & $Exe @Arguments; if ($LASTEXITCODE -ne 0) { throw "$Exe failed: $Arguments" } }
Set-Location (Split-Path $PSScriptRoot -Parent)
if (Test-Path .git) { throw 'Use a fresh extracted copy.' }
Run gh auth status
Run git init -b main
Run git config user.name 'Saba Maglakelidze'
Run git add .
Run git commit -m 'chore: initialize rental platform and CI'
Run gh repo create $Repository --public --source=. --remote=origin --push
Run gh issue create --title 'Improve home search accessibility' --body 'Add an accessible description to the home search.'
Run git switch -c feature/home-search
$p='index.html'; $s=Get-Content $p -Raw; [IO.File]::WriteAllText((Join-Path (Get-Location) $p),$s.Replace('<form action="cars.html">','<form action="cars.html" aria-label="Find a rental car">'))
Run git add $p
Run git commit -m 'feat: label home search form'
Run git push -u origin feature/home-search
Run gh pr create --base main --title 'feat: label home search form' --body 'Improves search accessibility. Review and wait for CI before merging.'
Run git switch main
Run gh issue create --title 'Improve listing filter accessibility' --body 'Provide an accessible label for the listing results.'
Run git switch -c feature/car-listing
$p='cars.html'; $s=Get-Content $p -Raw; [IO.File]::WriteAllText((Join-Path (Get-Location) $p),$s.Replace('id="cars" class="cards"','id="cars" class="cards" aria-live="polite"'))
Run git add $p
Run git commit -m 'feat: announce listing updates'
Run git push -u origin feature/car-listing
Run gh pr create --base main --title 'feat: announce listing updates' --body 'Makes filter results accessible. Review and wait for CI before merging.'
Run git switch main
Run gh issue create --title 'Demonstrate broken internal link detection' --body 'Introduce a temporary broken link and correct it after the CI failure.'
Run git switch -c fix/internal-link
$p='checkout.html'; $s=Get-Content $p -Raw; [IO.File]::WriteAllText((Join-Path (Get-Location) $p),$s.Replace('href="cars.html"','href="missing.html"'))
Run git add $p
Run git commit -m 'test: demonstrate broken internal link'
Run git push -u origin fix/internal-link
Run gh pr create --base main --title 'test: demonstrate and repair broken link' --body 'Intentional failure. Do not merge until corrected and reviewed.'
Write-Host 'Wait for failed CI and configure branch protection before running scripts/fix-demo.ps1.'
