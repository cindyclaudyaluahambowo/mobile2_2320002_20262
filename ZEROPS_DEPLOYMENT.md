# ⚡ ZEROPS.IO DEPLOYMENT GUIDE - TERCEPAT!

## ✅ Kenapa Zerops?
- **SUPER CEPAT** setup (10 menit total!)
- **Laravel template** built-in
- Free tier 20 GB storage
- MySQL/PostgreSQL gratis
- No credit card required
- Simple UI

---

## 🚀 QUICK DEPLOY (10 MENIT)

### STEP 1: Sign Up (2 menit)

1. Buka: **https://app.zerops.io/registration**
2. Sign up dengan email atau GitHub
3. Verify email
4. Login ke dashboard

---

### STEP 2: Create Project (1 menit)

1. Click **"Add new project"**
2. Project name: `mymart`
3. Click **"Create project"**

---

### STEP 3: Add Laravel Service (2 menit)

1. Di project, click **"Add new service"**
2. Pilih **"PHP"**
3. Select **"Laravel 11"** template
4. Settings:
   - **Service name:** `api`
   - **Hostname:** `api` (akan jadi api.mymart-xxxxx.zerops.app)
   - **PHP version:** 8.3
5. Click **"Add service"**

---

### STEP 4: Add Database (2 menit)

1. Click **"Add new service"** lagi
2. Pilih **"MySQL"** atau **"PostgreSQL"**
3. Recommended: **MySQL 8.0**
4. Settings:
   - **Service name:** `db`
   - **Mode:** High Availability (or Shared for free)
5. Click **"Add service"**

---

### STEP 5: Deploy Your Code (3 menit)

#### Option A: Push from GitHub (Recommended)

1. Go to service `api`
2. Click **"Deploy"** tab
3. Connect GitHub:
   - Authorize Zerops
   - Select repo: `Laravel-2320002-20261`
   - Branch: `main`
4. Zerops will auto-detect Laravel
5. Click **"Deploy"**

#### Option B: Zerops CLI (Alternatif)

```bash
# Install Zerops CLI
npm i -g @zerops/zcli

# Login
zcli login

# Push code
cd D:\mobile2_2320002_20262\mobile2_2320002_20262\CindyClaudyaAppApi
zcli push
```

---

### STEP 6: Configure Environment (Auto!)

Zerops **AUTO-CONFIGURE** Laravel environment dengan:
- Database connection (dari service `db`)
- App key auto-generated
- Cache & session auto-setup

**Manual override (optional):**
1. Go to service `api` → **"Environment Variables"**
2. Add custom variables jika perlu:
```env
APP_ENV=production
APP_DEBUG=false
```

---

### STEP 7: Run Migrations (1 menit)

1. Go to service `api` → **"Console"**
2. Run commands:
```bash
php artisan migrate --force
php artisan db:seed --force
```

**Or via CLI:**
```bash
zcli exec -- php artisan migrate --force
zcli exec -- php artisan db:seed --force
```

---

### STEP 8: Get Your URL & Test

1. Go to service `api` → **"Public routing"**
2. Your URL:
   ```
   https://api.mymart-xxxxx.zerops.app
   ```
3. Test:
```bash
curl https://api.mymart-xxxxx.zerops.app/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"cindy@test.com","password":"password"}'
```

✅ **DONE! Hanya 10 menit!**

---

## 🎯 ZEROPS AUTO-FEATURES

### Auto-Configured:
- ✅ PHP 8.3 with extensions
- ✅ Composer dependencies
- ✅ Laravel environment
- ✅ Database connection
- ✅ HTTPS/SSL
- ✅ Auto-restart on crash

### Free Tier:
- **20 GB** storage
- **Shared CPU**
- **Unlimited projects**
- **No credit card** required

---

## 📝 ZEROPS.YML (Optional - Advanced)

Jika mau custom build, buat `zerops.yml` di root Laravel:

```yaml
zerops:
  - setup: api
    build:
      base: php@8.3
      buildCommands:
        - composer install --no-dev --optimize-autoloader
      deployFiles:
        - vendor
        - app
        - bootstrap
        - config
        - database
        - public
        - resources
        - routes
        - storage
        - artisan
        - composer.json
        - composer.lock
    run:
      base: php-nginx@8.3
      prepareCommands:
        - php artisan config:cache
        - php artisan route:cache
        - php artisan view:cache
      initCommands:
        - php artisan migrate --force
        - php artisan db:seed --force
```

---

## 🆘 TROUBLESHOOTING

### ❌ Deploy Failed
**Solution:** Check build logs di Zerops dashboard

### ❌ Database Connection Error
**Solution:** Zerops auto-inject env vars, check service `db` is running

### ❌ Migration Failed
**Solution:** Run manually via Console

---

## 📊 COMPARISON

| Feature | Zerops | Render | Railway |
|---------|--------|--------|---------|
| **Setup Time** | ⚡ 10 min | 15 min | 15-30 min |
| **Laravel Template** | ✅ Yes | ❌ No | ❌ No |
| **Free Storage** | 20 GB | ∞ | 1 GB |
| **Sleep** | No | Yes | No |
| **Ease** | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ |

---

## 🎉 NEXT STEPS

1. ✅ Laravel deployed di Zerops
2. Copy URL: `https://api.mymart-xxxxx.zerops.app`
3. Update React Native `src/config/api.ts`
4. Ready for EAS Build!

---

**Zerops = Tercepat untuk Laravel!** ⚡

**Dashboard:** https://app.zerops.io  
**Docs:** https://docs.zerops.io
