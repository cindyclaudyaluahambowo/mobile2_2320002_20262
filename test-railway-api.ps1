# TEST RAILWAY API ENDPOINT
# Ganti [YOUR-RAILWAY-URL] dengan URL Railway Anda

$RAILWAY_URL = "https://your-app.up.railway.app"  # GANTI INI!

Write-Host "🚀 Testing Railway API..." -ForegroundColor Cyan
Write-Host "URL: $RAILWAY_URL/api/login" -ForegroundColor Yellow
Write-Host ""

$body = @{
    email = "cindy@test.com"
    password = "password"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$RAILWAY_URL/api/login" `
        -Method POST `
        -Body $body `
        -ContentType "application/json" `
        -Headers @{Accept="application/json"}
    
    Write-Host "✅ LOGIN BERHASIL!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Token: $($response.token)" -ForegroundColor Green
    Write-Host "User: $($response.user.name) - $($response.user.email)" -ForegroundColor Green
    Write-Host ""
    Write-Host "🎉 RAILWAY API WORKING!" -ForegroundColor Green
    
} catch {
    Write-Host "❌ LOGIN GAGAL!" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.ErrorDetails) {
        Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
    Write-Host ""
    Write-Host "🔧 Troubleshooting:" -ForegroundColor Yellow
    Write-Host "1. Pastikan Railway URL benar" -ForegroundColor White
    Write-Host "2. Check Railway deployment logs" -ForegroundColor White
    Write-Host "3. Pastikan database migration sukses" -ForegroundColor White
}
