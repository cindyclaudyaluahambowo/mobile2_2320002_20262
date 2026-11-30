# 🚀 RENDER.COM DEPLOYMENT GUIDE

## ✅ Kenapa Render?
- Paling mudah setup (10-15 menit)
- Free tier bagus (750 jam/bulan)
- PostgreSQL gratis
- No credit card required
- Auto SSL/HTTPS
- Deploy dari GitHub langsung

---

## 📝 STEP-BY-STEP DEPLOYMENT

### STEP 1: Sign Up Render (2 menit)

1. Buka: **https://render.com**
2. Click **"Get Started for Free"**
3. Sign up dengan **GitHub account**
4. Authorize Render to access GitHub

---

### STEP 2: Create Web Service (5 menit)

1. Di Render Dashboard, click **"New +"**
2. Select **"Web Service"**
3. Click **"Connect a repository"**
4. Pilih repository: **`Laravel-2320002-20261`**
5. Click **"Connect"**

---

### STEP 3: Configure Web Service (5 menit)

Fill in settings:

**Basic Info:**
- **Name:** `mymart-api` (atau nama lain)
- **Region:** `Singapore` (paling dekat)
- **Branch:** `main`
- **Root Directory:** leave empty (atau isi `.` jika Laravel di root)

**Build & Deploy:**
- **Runtime:** `PHP`
- **Build Command:**
  ```bash
  composer install --no-dev --optimize-autoloader && php artisan config:cache && php artisan route:cache && php artisan view:cache
  ```

- **Start Command:**
  ```bash
  php artisan migrate --force && php artisan db:seed --force && php artisan serve --host=0.0.0.0 --port=$PORT
  ```

**Instance Type:**
- Select **"Free"** (750 hours/month)

**Advanced (Optional):**
- **Auto-Deploy:** Yes (otomatis deploy saat push GitHub)

---

### STEP 4: Add PostgreSQL Database (3 menit)

1. Scroll ke section **"Environment"**
2. Sebelum create service, click **"Add Database"**
3. ATAU setelah create, go to Dashboard → **"New +"** → **"PostgreSQL"**
4. Settings:
   - **Name:** `mymart-db`
   - **Database:** `mymart_database`
   - **User:** `mymart_user`
   - **Region:** Same as web service (`Singapore`)
   - **Plan:** **Free**
5. Click **"Create Database"**
6. Wait 1-2 menit, database ready

---

### STEP 5: Configure Environment Variables (5 menit)

1. Go back to your **Web Service**
2. Go to **"Environment"** tab
3. Click **"Add Environment Variable"**
4. Add variables berikut:

```env
APP_NAME=MyMartAPI
APP_ENV=production
APP_KEY=base64:xbPbbkDtfnA9WBWSM7ZNXLLt3AteDLdCiuR1NsaEB10=
APP_DEBUG=false
APP_URL=https://mymart-api.onrender.com

# Database (dari Render PostgreSQL)
DB_CONNECTION=pgsql
DB_HOST=[Internal Database URL dari Render]
DB_PORT=5432
DB_DATABASE=mymart_database
DB_USERNAME=mymart_user
DB_PASSWORD=[Auto-generated password dari Render]

# Session & Cache
SESSION_DRIVER=database
CACHE_STORE=database
QUEUE_CONNECTION=database

# Logs
LOG_CHANNEL=stack
LOG_LEVEL=error

BCRYPT_ROUNDS=12
```

**PENTING:**
- `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` ambil dari PostgreSQL database info
- Di PostgreSQL dashboard, ada section **"Connections"** → Copy **"Internal Database URL"**
- Atau gunakan individual credentials

**Shortcut:**
Render bisa auto-inject database credentials dengan variable:
```
DATABASE_URL=${{mymart-db.DATABASE_URL}}
```

Lalu di Laravel `config/database.php`, parse `DATABASE_URL` (Render support this natively)

---

### STEP 6: Deploy! (10-15 menit)

1. Click **"Create Web Service"**
2. Render akan mulai:
   - Clone repository dari GitHub
   - Install dependencies (`composer install`)
   - Run build commands
   - Start Laravel server
   - Run migrations & seeders
3. Monitor di **"Logs"** tab
4. Wait sampai status jadi **"Live"** (hijau)

---

### STEP 7: Get Your URL

Setelah deploy sukses:
1. Render akan generate URL:
   ```
   https://mymart-api.onrender.com
   ```
2. Copy URL ini
3. Update di Web Service environment:
   ```
   APP_URL=https://mymart-api.onrender.com
   ```
4. Redeploy (auto jika ada perubahan)

---

### STEP 8: Test API (5 menit)

Test endpoint:
```bash
curl https://mymart-api.onrender.com/api/login \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"email":"cindy@test.com","password":"password"}'
```

**Expected response:**
```json
{
  "success": true,
  "token": "...",
  "user": {
    "id": 1,
    "name": "Cindy Claudya Luahambowo",
    "email": "cindy@test.com"
  }
}
```

✅ **API WORKING!**

---

## 🔧 TROUBLESHOOTING

### ❌ Build Failed - "composer: command not found"
**Solution:** Render auto-detects PHP. Check `composer.json` exists in root.

### ❌ Database Connection Error
**Solution:** 
1. Check PostgreSQL database is running
2. Verify `DATABASE_URL` or individual credentials correct
3. Check Laravel `config/database.php` supports PostgreSQL

### ❌ Migration Failed - "could not connect to server"
**Solution:**
1. Use **Internal Database URL**, not External
2. Format: `postgresql://user:pass@host:5432/dbname`

### ❌ 503 Service Unavailable
**Solution:**
- Free tier sleeps after 15 minutes idle
- First request will wake it (~30 seconds)
- Normal behavior for free tier

### ❌ Laravel Error: "No application encryption key"
**Solution:** 
Check `APP_KEY` in environment variables.
Generate new: `php artisan key:generate --show`

---

## ⚡ RENDER FEATURES

### Auto-Deploy
- Push ke GitHub → Render auto-deploy
- No manual trigger needed

### Free Tier Limits
- **750 hours/month** (cukup untuk always-on ~31 hari)
- **100 GB bandwidth/month**
- **512 MB RAM**
- **0.5 CPU**

### Sleep Behavior
- Sleep after 15 minutes idle
- Wake up on first request (~30 seconds)
- **Upgrade to paid** ($7/month) for always-on

---

## 🎯 AFTER SUCCESS

1. **Save URL:** `https://mymart-api.onrender.com`
2. **Update React Native:**
   ```typescript
   // src/config/api.ts
   export const API_BASE_URL = "https://mymart-api.onrender.com/api";
   ```
3. **Commit & push**
4. **Ready for EAS Build!**

---

## 📊 COMPARISON: RENDER vs RAILWAY

| Feature | Render | Railway |
|---------|--------|---------|
| **Setup Ease** | ⭐⭐⭐ | ⭐⭐ |
| **Free Hours** | 750h | 500h |
| **Database** | PostgreSQL | MySQL/PostgreSQL |
| **Sleep** | Yes (15m) | No |
| **Cold Start** | ~30s | N/A |
| **GitHub Auth** | Simple | Sometimes buggy |

---

**Render = Easiest untuk Laravel!** 🚀

**Dashboard:** https://dashboard.render.com

**Docs:** https://render.com/docs
