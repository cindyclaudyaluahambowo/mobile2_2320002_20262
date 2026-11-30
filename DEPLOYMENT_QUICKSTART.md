# ⚡ DEPLOYMENT QUICK START

## 🎯 TUGAS UTS: Deploy Laravel + React Native

**Deadline:** H-1 sebelum UTS Mobile 2  
**Submit:** https://forms.gle/XNgwLcSCW3sFY47E7

---

## PART 1: DEPLOY LARAVEL (30 menit)

### 1. Persiapan (5 menit)
```bash
cd D:\mobile2_2320002_20262\mobile2_2320002_20262\CindyClaudyaAppApi
git add .
git commit -m "feat: Add Railway deployment config"
git push
```

✅ File `Procfile` dan `nixpacks.toml` sudah dibuat!

### 2. Railway Setup (10 menit)

1. **Sign up:** https://railway.app (gunakan GitHub)
2. **New Project** → Deploy from GitHub
3. **Select repo:** `mobile2_2320002_20262` 
4. **Select folder:** `CindyClaudyaAppApi`
5. **Add Database:** Click "+ New" → MySQL
6. **Generate Domain:** Settings → Networking → Generate Domain
7. **Deploy:** Otomatis setelah config selesai

### 3. Test API (5 menit)

```bash
curl https://[YOUR-RAILWAY-URL]/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"cindy@test.com","password":"password"}'
```

✅ **Jika sukses → Dapat token** → Laravel deployed!

---

## PART 2: DEPLOY REACT NATIVE EXPO (60 menit)

### 1. Install EAS CLI (5 menit)
```bash
npm install -g eas-cli
eas login
```

**Belum punya account?**
```bash
eas register
```

### 2. Update API URL (10 menit)

Edit `src/config/api.ts`:
```typescript
export const API_BASE_URL = "https://[YOUR-RAILWAY-URL]/api";
```

**GANTI** `[YOUR-RAILWAY-URL]` dengan URL Railway production Anda!

### 3. Configure EAS (10 menit)
```bash
cd D:\mobile2_2320002_20262\mobile2_2320002_20262
eas build:configure
```

Pilih: **All** (Android + iOS)

### 4. Build APK (30 menit)
```bash
eas build --platform android --profile preview
```

Tunggu build selesai (15-30 menit di cloud).

### 5. Download APK (5 menit)

1. EAS akan berikan link download
2. Download APK
3. Install di HP
4. Test login dengan: `cindy@test.com` / `password`

---

## 📝 SUBMIT FORM

Kumpulkan 3 link ini:

1. **Backend URL (Railway):**  
   `https://your-app.up.railway.app`

2. **APK Download (EAS):**  
   `https://expo.dev/accounts/.../builds/...`

3. **GitHub Repo:**  
   `https://github.com/cindyclaudyaluahambowo/mobile2_2320002_20262`

**Submit:** 👉 https://forms.gle/XNgwLcSCW3sFY47E7

---

## ✅ CHECKLIST

### Railway Deployment
- [ ] Push ke GitHub
- [ ] Railway project created
- [ ] MySQL database added
- [ ] Domain generated
- [ ] API tested (login endpoint working)

### EAS Build
- [ ] EAS CLI installed
- [ ] API URL updated to production
- [ ] `eas build:configure` done
- [ ] APK built successfully
- [ ] APK downloaded & tested di HP

### Submission
- [ ] Form submitted dengan 3 link

---

## 🆘 TROUBLESHOOTING CEPAT

**Railway build failed?**
→ Check logs di Railway dashboard

**EAS not authenticated?**
```bash
eas logout && eas login
```

**APK build failed?**
→ Check `app.json` valid JSON

**API connection failed di APK?**
→ Pastikan API URL production benar di `src/config/api.ts`

---

**Detail lengkap:** Lihat `DEPLOYMENT_GUIDE.md`

**Good luck!** 🚀
