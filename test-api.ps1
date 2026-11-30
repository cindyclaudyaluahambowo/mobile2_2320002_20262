$body = @{
    email = "cindy@test.com"
    password = "password"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://192.168.1.4:8000/api/login" `
        -Method POST `
        -Body $body `
        -ContentType "application/json" `
        -Headers @{Accept="application/json"}
    
    Write-Host "✅ LOGIN BERHASIL!" -ForegroundColor Green
    Write-Host "Token: $($response.token)"
    Write-Host "User: $($response.user.name) - $($response.user.email)"
} catch {
    Write-Host "❌ LOGIN GAGAL!" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)"
    if ($_.ErrorDetails) {
        Write-Host "Details: $($_.ErrorDetails.Message)"
    }
}
