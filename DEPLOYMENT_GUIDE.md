# 🚀 PANDUAN DEPLOYMENT - LARAVEL + REACT NATIVE EXPO

## 📋 OVERVIEW

Tugas deployment terdiri dari 2 bagian:
1. **Deploy Laravel Backend** ke hosting gratis
2. **Deploy React Native Expo** menggunakan EAS Build

---

## PART 1: DEPLOY LARAVEL BACKEND KE RAILWAY.APP

### ✅ Kenapa Railway?
- ✅ Gratis (500 jam per bulan)
- ✅ Support MySQL/PostgreSQL gratis
- ✅ Auto-deployment dari GitHub
- ✅ Mudah setup
- ✅ Dapat URL production

### 📝 STEP 1: PERSIAPAN PROJECT LARAVEL

#### 1.1 Buat file `Procfile` di root Laravel folder

```bash
cd D:\mobile2_2320002_20262\mobile2_2320002_20262\CindyClaudyaAppApi
```

Buat file `Procfile` (tanpa ekstensi) dengan isi:
```
web: php artisan migrate --force && php artisan db:seed --force && php artisan serve --host=0.0.0.0 --port=$PORT
```

#### 1.2 Buat file `nixpacks.toml` di root Laravel folder

```toml
[phases.setup]
nixPkgs = ['php83', 'php83Packages.composer']

[phases.install]
cmds = ['composer install --no-dev --optimize-autoloader']

[phases.build]
cmds = ['php artisan config:cache', 'php artisan route:cache', 'php artisan view:cache']

[start]
cmd = 'php artisan migrate --force && php artisan db:seed --force && php artisan serve --host=0.0.0.0 --port=$PORT'
```

#### 1.3 Update `.gitignore` Laravel

Pastikan `.env` TIDAK di-ignore sementara (untuk Railway baca config):

Buka `.gitignore`, comment atau hapus baris:
```
# .env
```

**ATAU** bisa buat `.env.example` yang lengkap untuk Railway.

#### 1.4 Commit perubahan ke GitHub

```bash
cd D:\mobile2_2320002_20262\mobile2_2320002_20262\CindyClaudyaAppApi
git add .
git commit -m "feat: Add Railway deployment config"
git push
```

---

### 📝 STEP 2: DEPLOY KE RAILWAY

#### 2.1 Sign Up Railway.app

1. Buka https://railway.app
2. Click **"Start a New Project"**
3. Sign up dengan **GitHub account** Anda
4. Authorize Railway to access your GitHub

#### 2.2 Create New Project

1. Click **"New Project"**
2. Pilih **"Deploy from GitHub repo"**
3. Pilih repository: `mobile2_2320002_20262`
4. Pilih folder: `CindyClaudyaAppApi` (Laravel folder)

#### 2.3 Add MySQL Database

1. Di project Railway, click **"+ New"**
2. Pilih **"Database"** → **"Add MySQL"**
3. Railway akan auto-generate MySQL database
4. Database credentials akan otomatis terisi di environment variables

#### 2.4 Configure Environment Variables

1. Click service Laravel Anda
2. Go to **"Variables"** tab
3. Add variables berikut:

```env
APP_NAME=CindyClaudyaApp
APP_ENV=production
APP_KEY=base64:xbPbbkDtfnA9WBWSM7ZNXLLt3AteDLdCiuR1NsaEB10=
APP_DEBUG=false
APP_URL=${RAILWAY_PUBLIC_DOMAIN}

DB_CONNECTION=mysql
DB_HOST=${{MySQL.MYSQLHOST}}
DB_PORT=${{MySQL.MYSQLPORT}}
DB_DATABASE=${{MySQL.MYSQLDATABASE}}
DB_USERNAME=${{MySQL.MYSQLUSER}}
DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}

SESSION_DRIVER=database
CACHE_STORE=database
QUEUE_CONNECTION=database

LOG_CHANNEL=stack
LOG_LEVEL=error
```

**Note:** Railway auto-inject MySQL variables dengan format `${{MySQL.VARIABLE}}`

#### 2.5 Generate Public Domain

1. Go to **"Settings"** tab
2. Scroll ke **"Networking"**
3. Click **"Generate Domain"**
4. Railway akan generate URL seperti: `your-app.up.railway.app`
5. **CATAT URL INI** - akan digunakan untuk React Native config

#### 2.6 Deploy

1. Click **"Deploy"**
2. Tunggu build process (5-10 menit pertama kali)
3. Check logs untuk memastikan no error
4. Jika sukses, test URL: `https://your-app.up.railway.app/api/login`

#### 2.7 Test API Endpoint

```bash
curl -X POST https://your-app.up.railway.app/api/login \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"email":"cindy@test.com","password":"password"}'
```

Harus return JSON dengan token.

---

## PART 2: DEPLOY REACT NATIVE EXPO DENGAN EAS

### ✅ Apa itu EAS?
- **Expo Application Services**
- Build APK/IPA tanpa perlu Android Studio/Xcode
- Cloud-based build service

### 📝 STEP 1: SETUP EAS CLI

#### 1.1 Install EAS CLI globally

```bash
npm install -g eas-cli
```

#### 1.2 Login ke Expo account

```bash
eas login
```

**Jika belum punya account:**
```bash
eas register
```

Atau sign up di: https://expo.dev/signup

#### 1.3 Configure EAS di project

```bash
cd D:\mobile2_2320002_20262\mobile2_2320002_20262
eas build:configure
```

Pilih:
- Platform: **All** (iOS + Android)
- EAS will generate `eas.json` automatically

---

### 📝 STEP 2: UPDATE CONFIG UNTUK PRODUCTION

#### 2.1 Update `src/config/api.ts`

Ganti IP lokal dengan URL Railway production:

```typescript
// PRODUCTION URL dari Railway
export const API_BASE_URL = "https://your-app.up.railway.app/api";
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");
```

**GANTI** `your-app.up.railway.app` dengan URL Railway Anda yang sebenarnya!

#### 2.2 Update `app.json`

Pastikan config lengkap:

```json
{
  "expo": {
    "name": "MyMart - Minimarket Manager",
    "slug": "mymart-minimarket",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#FFF0F3"
    },
    "android": {
      "package": "com.cindyclaudya.mymart",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#FFF0F3"
      },
      "permissions": [
        "CAMERA",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE"
      ]
    },
    "ios": {
      "bundleIdentifier": "com.cindyclaudya.mymart",
      "buildNumber": "1.0.0",
      "supportsTablet": true
    },
    "extra": {
      "eas": {
        "projectId": "YOUR_PROJECT_ID_HERE"
      }
    }
  }
}
```

---

### 📝 STEP 3: BUILD APK UNTUK ANDROID

#### 3.1 Build Android APK (Production)

```bash
cd D:\mobile2_2320002_20262\mobile2_2320002_20262
eas build --platform android --profile production
```

**Atau build preview (untuk testing):**

```bash
eas build --platform android --profile preview
```

#### 3.2 Proses Build

1. EAS akan upload project Anda ke cloud
2. Build process di cloud (15-30 menit)
3. Anda akan dapat link download APK
4. Download APK dan test di HP

#### 3.3 Build iOS (Optional - jika ada MacBook)

```bash
eas build --platform ios --profile production
```

**Note:** iOS build butuh Apple Developer Account ($99/tahun)

---

### 📝 STEP 4: CUSTOMIZE `eas.json`

Jika ingin custom build config, edit `eas.json`:

```json
{
  "cli": {
    "version": ">= 13.2.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "buildConfiguration": "Release"
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

---

## 📝 STEP 5: SUBMIT KE GOOGLE FORM

Setelah kedua deployment selesai:

### Informasi yang harus dikumpulkan:

1. **Link Backend Laravel (Railway):**
   ```
   https://your-app.up.railway.app
   ```

2. **Link APK Download (EAS Build):**
   ```
   https://expo.dev/accounts/[username]/projects/[project]/builds/[build-id]
   ```

3. **Link GitHub Repository:**
   ```
   https://github.com/cindyclaudyaluahambowo/mobile2_2320002_20262
   ```

### Submit ke Google Form:
👉 https://forms.gle/XNgwLcSCW3sFY47E7

---

## 🔧 TROUBLESHOOTING

### Railway Deployment Issues

#### ❌ Build failed - PHP version mismatch
**Solution:** Update `nixpacks.toml` dengan PHP version yang sesuai

#### ❌ Database connection error
**Solution:** Check environment variables Railway, pastikan MySQL variables correct

#### ❌ Migration failed
**Solution:** 
```bash
# Di Railway, go to service → Variables
# Add: DB_CONNECTION=mysql
# Redeploy
```

### EAS Build Issues

#### ❌ "Not authenticated"
**Solution:**
```bash
eas logout
eas login
```

#### ❌ "Project not configured"
**Solution:**
```bash
eas build:configure
```

#### ❌ Build stuck/failed
**Solution:** Check `eas.json` config, pastikan valid JSON

---

## 📊 CHECKLIST DEPLOYMENT

### Backend Laravel ✅
- [ ] Procfile created
- [ ] nixpacks.toml created
- [ ] Pushed to GitHub
- [ ] Railway project created
- [ ] MySQL database added
- [ ] Environment variables configured
- [ ] Public domain generated
- [ ] API endpoint tested
- [ ] Seeder running (test users available)

### React Native Expo ✅
- [ ] EAS CLI installed
- [ ] Logged in to Expo account
- [ ] `eas build:configure` executed
- [ ] `src/config/api.ts` updated with production URL
- [ ] `app.json` configured properly
- [ ] Android APK built successfully
- [ ] APK downloaded and tested
- [ ] Link APK saved

### Submission ✅
- [ ] Link Railway backend
- [ ] Link EAS build APK
- [ ] Link GitHub repo
- [ ] Form submitted

---

## 🎯 TIMELINE RECOMMENDED

**Day 1-2:** Deploy Laravel ke Railway
**Day 3:** Test API production, fix bugs
**Day 4-5:** Setup EAS dan build APK
**Day 6:** Test APK di HP, final check
**Day 7:** Submit form

**Deadline:** H-1 sebelum UTS

---

## 📞 HELP & RESOURCES

- **Railway Docs:** https://docs.railway.app
- **EAS Build Docs:** https://docs.expo.dev/build/introduction/
- **Expo Dev Dashboard:** https://expo.dev/accounts/[username]/projects

---

## ⚠️ IMPORTANT NOTES

1. **Railway Free Tier:** 500 jam/bulan, cukup untuk testing & demo
2. **EAS Build:** Gratis dengan limit, cukup untuk 1 build
3. **API URL:** Pastikan update di React Native sebelum build
4. **Test Thoroughly:** Test API production sebelum build APK
5. **Backup:** Simpan semua link (Railway, EAS, GitHub)

---

Semoga panduan ini membantu! Good luck dengan deployment! 🚀
