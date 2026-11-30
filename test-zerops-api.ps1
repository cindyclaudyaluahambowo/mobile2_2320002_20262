# TEST ZEROPS API ENDPOINT
# Ganti [YOUR-ZEROPS-URL] dengan URL Zerops Anda

$ZEROPS_URL = "https://api-mymart-xxxxx.zerops.app"  # GANTI INI!

Write-Host "🚀 Testing Zerops API..." -ForegroundColor Cyan
Write-Host "URL: $ZEROPS_URL/api/login" -ForegroundColor Yellow
Write-Host ""

$body = @{
    email = "cindy@test.com"
    password = "password"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$ZEROPS_URL/api/login" `
        -Method POST `
        -Body $body `
        -ContentType "application/json" `
        -Headers @{Accept="application/json"}
    
    Write-Host "✅ LOGIN BERHASIL!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Token: $($response.token)" -ForegroundColor Green
    Write-Host "User: $($response.user.name) - $($response.user.email)" -ForegroundColor Green
    Write-Host ""
    Write-Host "🎉 ZEROPS API WORKING!" -ForegroundColor Green
    
} catch {
    Write-Host "❌ LOGIN GAGAL!" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.ErrorDetails) {
        Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
    Write-Host ""
    Write-Host "🔧 Troubleshooting:" -ForegroundColor Yellow
    Write-Host "1. Pastikan Zerops URL benar" -ForegroundColor White
    Write-Host "2. Check Zerops deployment logs" -ForegroundColor White
    Write-Host "3. Pastikan database migration sukses" -ForegroundColor White
}
