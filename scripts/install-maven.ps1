# Helper script to fix Chocolatey lock and install Maven (run as Administrator)
# Usage: Open PowerShell as Administrator and run: .\scripts\install-maven.ps1

# Stop any lingering Chocolatey processes
Get-Process choco -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Remove the problematic lock folder if it exists (from Chocolatey error)
$lockPath = 'C:\ProgramData\chocolatey\lib\195dd1adac72bd9b98ef8ba45defcd98c8ca7173'
if (Test-Path $lockPath) {
    Remove-Item -Path $lockPath -Force -Recurse
}

# Remove any partially installed maven folder
$mavenFolder = 'C:\ProgramData\chocolatey\lib\maven'
if (Test-Path $mavenFolder) {
    Remove-Item -Path $mavenFolder -Force -Recurse
}

# Attempt to upgrade Chocolatey itself (skip if not desired)
Write-Host "Upgrading Chocolatey (may require admin)..."
choco upgrade chocolatey -y

# Install Maven
Write-Host "Installing Maven via Chocolatey..."
choco install maven -y

# Verify installation
Write-Host "Verifying mvn installation..."
$mvn = Get-Command mvn -ErrorAction SilentlyContinue
if ($mvn) {
    & mvn -v
} else {
    Write-Host "mvn not found in PATH. If choco reported success, restart your shell or Windows session and try 'mvn -v' again." -ForegroundColor Yellow
}
