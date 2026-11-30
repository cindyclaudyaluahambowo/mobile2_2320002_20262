# TEST RAILWAY PRODUCTION API
$RAILWAY_URL = "https://laravel-2320002-20261-production.up.railway.app"

Write-Host "Testing Railway API: $RAILWAY_URL/api/login" -ForegroundColor Cyan

$body = @{
    email = "cindy@test.com"
    password = "password"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$RAILWAY_URL/api/login" -Method POST -Body $body -ContentType "application/json" -Headers @{Accept="application/json"}
    
    Write-Host "SUCCESS! Login berhasil!" -ForegroundColor Green
    Write-Host "Token: $($response.token)" -ForegroundColor Green
    Write-Host "User: $($response.user.name) - $($response.user.email)" -ForegroundColor Green
    
} catch {
    Write-Host "FAILED! Error: $($_.Exception.Message)" -ForegroundColor Red
}
