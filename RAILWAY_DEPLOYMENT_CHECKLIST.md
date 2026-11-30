# ✅ RAILWAY DEPLOYMENT CHECKLIST

## 🎯 GOAL: Deploy Laravel Backend ke Railway.app

**Repository GitHub:** ✅ SUDAH READY
- Laravel: `github.com/cindyclaudyaluahambowo/Laravel-2320002-20261`
- Config: `Procfile` & `nixpacks.toml` ✅

---

## 📋 CHECKLIST DEPLOYMENT:

### PHASE 1: RAILWAY SETUP
- [ ] 1.1 Sign up Railway.app dengan GitHub
- [ ] 1.2 Authorize Railway to access GitHub
- [ ] 1.3 Verify email (jika diminta)

### PHASE 2: CREATE PROJECT
- [ ] 2.1 Click "New Project"
- [ ] 2.2 Select "Deploy from GitHub repo"
- [ ] 2.3 Choose repository: `Laravel-2320002-20261`
- [ ] 2.4 Wait for auto-detection (Laravel detected)

### PHASE 3: ADD DATABASE
- [ ] 3.1 Click "+ New" di project
- [ ] 3.2 Select "Database" → "Add MySQL"
- [ ] 3.3 Wait for MySQL provisioning (1-2 menit)
- [ ] 3.4 Verify MySQL credentials generated

### PHASE 4: ENVIRONMENT VARIABLES
- [ ] 4.1 Click Laravel service
- [ ] 4.2 Go to "Variables" tab
- [ ] 4.3 Add variables (copy dari guide):
  - [ ] APP_NAME
  - [ ] APP_ENV=production
  - [ ] APP_KEY (sama dari .env lokal)
  - [ ] APP_DEBUG=false
  - [ ] APP_URL=${{RAILWAY_PUBLIC_DOMAIN}}
  - [ ] DB_CONNECTION=mysql
  - [ ] DB_HOST=${{MySQL.MYSQLHOST}}
  - [ ] DB_PORT=${{MySQL.MYSQLPORT}}
  - [ ] DB_DATABASE=${{MySQL.MYSQLDATABASE}}
  - [ ] DB_USERNAME=${{MySQL.MYSQLUSER}}
  - [ ] DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
  - [ ] SESSION_DRIVER=database
  - [ ] CACHE_STORE=database
  - [ ] LOG_LEVEL=error

### PHASE 5: GENERATE DOMAIN
- [ ] 5.1 Go to "Settings" tab
- [ ] 5.2 Scroll to "Networking" section
- [ ] 5.3 Click "Generate Domain"
- [ ] 5.4 Copy URL (contoh: `https://mymart-api-production.up.railway.app`)
- [ ] 5.5 **SAVE URL INI** (untuk React Native config nanti)

### PHASE 6: DEPLOYMENT
- [ ] 6.1 Railway auto-deploy setelah config selesai
- [ ] 6.2 Go to "Deployments" tab
- [ ] 6.3 Click latest deployment → "View Logs"
- [ ] 6.4 Monitor logs:
  - [ ] Composer install ✅
  - [ ] Laravel config cache ✅
  - [ ] Database migrate ✅
  - [ ] Database seed ✅
  - [ ] Server started ✅
- [ ] 6.5 Wait for "Build Successful" + "Deployment Successful"

### PHASE 7: TESTING
- [ ] 7.1 Edit `test-railway-api.ps1`
- [ ] 7.2 Ganti `$RAILWAY_URL` dengan URL Railway Anda
- [ ] 7.3 Run: `.\test-railway-api.ps1`
- [ ] 7.4 Verify response:
  - [ ] Status 200 ✅
  - [ ] Token generated ✅
  - [ ] User data returned ✅

### PHASE 8: DOCUMENTATION
- [ ] 8.1 Catat URL Railway production
- [ ] 8.2 Screenshot dashboard Railway
- [ ] 8.3 Screenshot API test success
- [ ] 8.4 URL siap untuk update React Native config

---

## 🔗 LINKS PENTING:

**Railway Dashboard:** https://railway.app/dashboard

**Your Projects:**
- After deploy: https://railway.app/project/[project-id]

**GitHub Repo:**
- Laravel: https://github.com/cindyclaudyaluahambowo/Laravel-2320002-20261
- React Native: https://github.com/cindyclaudyaluahambowo/mobile2_2320002_20262

---

## 📝 CATATAN PENTING:

### Environment Variables Format:
Railway menggunakan format `${{ServiceName.VARIABLE}}` untuk reference antar service.

Contoh:
```
DB_HOST=${{MySQL.MYSQLHOST}}
```
Railway akan auto-replace dengan value sebenarnya.

### Domain Format:
Railway generate domain dengan pattern:
```
https://[service-name]-[environment]-[random].up.railway.app
```

Contoh:
```
https://mymart-api-production-a1b2c3.up.railway.app
```

### Free Tier Limits:
- **500 hours/month** execution time
- **100 GB** network egress/month
- **1 GB** memory per service
- **1 GB** storage per database

**Cukup untuk demo & testing!**

---

## 🆘 TROUBLESHOOTING:

### ❌ Build Failed - "No composer.lock"
**Solution:** Railway needs `composer.lock`. Push it:
```bash
cd CindyClaudyaAppApi
git add composer.lock
git commit -m "Add composer.lock"
git push
```

### ❌ Database Connection Error
**Solution:** 
1. Check Variables tab
2. Verify `DB_HOST=${{MySQL.MYSQLHOST}}` format correct
3. Restart deployment

### ❌ Migration Failed
**Solution:** Check logs:
- Database credentials correct?
- MySQL service running?
- Migration files valid?

### ❌ 500 Internal Server Error
**Solution:**
1. Check deployment logs
2. Set `APP_DEBUG=true` temporarily
3. Check Laravel logs di Railway

### ❌ Domain Not Working
**Solution:**
1. Wait 2-3 minutes after generation
2. Check deployment status (must be "Active")
3. Test with curl first

---

## ✅ SUCCESS CRITERIA:

**Railway deployment sukses jika:**
1. ✅ Build status: "Successful"
2. ✅ Deployment status: "Active"
3. ✅ Public domain accessible
4. ✅ API endpoint `/api/login` return 200 OK
5. ✅ Database seeded (test user available)
6. ✅ Token generated successfully

---

## 📊 ESTIMASI WAKTU:

| Step | Waktu |
|------|-------|
| Sign up Railway | 5 menit |
| Create project | 5 menit |
| Add database | 2 menit |
| Configure variables | 10 menit |
| Generate domain | 2 menit |
| First deployment | 15-20 menit |
| Testing | 5 menit |
| **TOTAL** | **~45 menit** |

---

## 🎯 NEXT STEP AFTER SUCCESS:

Setelah Railway deploy sukses:

1. **Catat URL Railway:**
   ```
   https://[your-app].up.railway.app
   ```

2. **Update React Native config:**
   ```bash
   # Edit src/config/api.ts
   export const API_BASE_URL = "https://[your-railway-url]/api";
   ```

3. **Commit & push:**
   ```bash
   git add src/config/api.ts
   git commit -m "Update API URL to Railway production"
   git push
   ```

4. **Ready untuk EAS Build!**

---

**Good luck dengan Railway deployment!** 🚀
