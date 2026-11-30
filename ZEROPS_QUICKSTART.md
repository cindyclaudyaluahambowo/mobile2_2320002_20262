# ⚡ ZEROPS DEPLOYMENT - QUICK START

## 🎯 Total Time: 10-15 menit!

---

## ✅ CHECKLIST DEPLOYMENT

### □ STEP 1: Sign Up (2 min)
- [ ] Buka: https://app.zerops.io/registration
- [ ] Sign up dengan GitHub atau Email
- [ ] Verify email
- [ ] Login ke dashboard

### □ STEP 2: Create Project (1 min)
- [ ] Click "Add new project"
- [ ] Project name: `mymart`
- [ ] Click "Create project"

### □ STEP 3: Add Laravel Service (2 min)
- [ ] Click "Add new service"
- [ ] Select: **PHP**
- [ ] Template: **Laravel**
- [ ] Service name: `api`
- [ ] PHP version: `8.3`
- [ ] Mode: Shared (gratis)
- [ ] Click "Add service"

### □ STEP 4: Add MySQL Database (2 min)
- [ ] Click "Add new service" lagi
- [ ] Select: **MySQL**
- [ ] Service name: `db`
- [ ] MySQL version: `8.0`
- [ ] Mode: Shared (gratis)
- [ ] Click "Add service"

### □ STEP 5: Deploy Code (3 min)
- [ ] Go to service `api`
- [ ] Click "Deploy" tab
- [ ] Connect repository: `Laravel-2320002-20261`
- [ ] Branch: `main`
- [ ] Click "Deploy"
- [ ] Wait deployment finish (~3 min)

### □ STEP 6: Run Migration (2 min)
- [ ] Go to service `api`
- [ ] Click "Console" tab
- [ ] Run: `php artisan migrate --force`
- [ ] Run: `php artisan db:seed --force`
- [ ] Verify success ✅

### □ STEP 7: Get URL (1 min)
- [ ] Go to service `api`
- [ ] Click "Public routing" tab
- [ ] Copy URL: `https://api-mymart-xxxxx.zerops.app`
- [ ] Save URL untuk nanti

### □ STEP 8: Test API (2 min)
- [ ] Edit `test-zerops-api.ps1`
- [ ] Update `$ZEROPS_URL` dengan URL Anda
- [ ] Run: `.\test-zerops-api.ps1`
- [ ] Verify response: Token ✅ User ✅

---

## 🎯 AFTER SUCCESS

✅ Laravel backend deployed!  
✅ Database seeded dengan test users  
✅ API endpoint working

**URL Production:** `https://api-mymart-xxxxx.zerops.app`

---

## 📝 NEXT STEPS

### 1. Update React Native Config

Edit `src/config/api.ts`:
```typescript
export const API_BASE_URL = "https://api-mymart-xxxxx.zerops.app/api";
```

### 2. Commit Changes
```bash
git add src/config/api.ts
git commit -m "Update API URL to Zerops production"
git push
```

### 3. Ready for EAS Build!

Lanjut ke EAS deployment untuk build APK.

---

## 🆘 TROUBLESHOOTING

### ❌ Deploy failed
**Check:** Build logs di Zerops dashboard

### ❌ Database connection error
**Solution:** Database auto-connected, check service `db` status

### ❌ Migration failed
**Solution:** Run manual via Console tab

### ❌ 404 Not Found
**Solution:** 
- Check deployment status (must be "Running")
- Wait 1-2 minutes after first deploy
- Verify domain in Public routing

---

## 📊 WHAT YOU GET (FREE)

✅ **20 GB** storage  
✅ **Unlimited** bandwidth  
✅ **MySQL** database included  
✅ **Auto SSL/HTTPS**  
✅ **Always on** (no sleep)  
✅ **Auto-scaling**

---

## 🔗 LINKS

**Zerops Dashboard:** https://app.zerops.io  
**Documentation:** https://docs.zerops.io  
**GitHub Repo:** https://github.com/cindyclaudyaluahambowo/Laravel-2320002-20261

---

## ✅ SUBMISSION INFO

Setelah sukses, kumpulkan:

1. **Backend URL:** `https://api-mymart-xxxxx.zerops.app`
2. **GitHub Repo:** `https://github.com/cindyclaudyaluahambowo/Laravel-2320002-20261`
3. **APK Link:** (after EAS build)

**Form:** https://forms.gle/XNgwLcSCW3sFY47E7

---

**Good luck!** 🚀
