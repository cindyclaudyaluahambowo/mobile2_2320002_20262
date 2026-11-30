# 📱 CARA JALANKAN APLIKASI DI HP

## ✅ STATUS: Expo Development Server SUDAH RUNNING
- **Port:** 8081 (default)
- **Status:** ✅ LISTEN / READY

---

## 🚀 LANGKAH-LANGKAH:

### 1️⃣ Install Expo Go di HP Anda
- **Android:** [Google Play Store - Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent)
- **iOS:** [App Store - Expo Go](https://apps.apple.com/app/expo-go/id982107779)

### 2️⃣ Pastikan HP dan Laptop di Network yang Sama
- HP dan Laptop harus connect ke **WiFi yang sama**
- Contoh: Kedua device connect ke `WiFi-Rumah` yang sama

### 3️⃣ Cek IP Address Laptop Anda
Jalankan command ini di terminal/PowerShell:
```powershell
ipconfig
```

Cari **IPv4 Address** di bagian `Wireless LAN adapter Wi-Fi`:
```
IPv4 Address. . . . . . . . . . . : 192.168.1.XXX
```
Catat IP ini! (contoh: `192.168.1.100`)

### 4️⃣ Buka Expo Go di HP

**Pilih salah satu cara:**

#### CARA 1: QR Code (Tercepat)
1. Di terminal/PowerShell tempat Expo running, akan muncul **QR Code**
2. Buka **Expo Go** di HP
3. Tap **"Scan QR Code"**
4. Scan QR code dari terminal
5. ✅ Aplikasi akan load otomatis

#### CARA 2: Manual URL
1. Buka **Expo Go** di HP
2. Tap **"Enter URL manually"**
3. Masukkan URL:
   ```
   exp://[IP-LAPTOP-ANDA]:8081
   ```
   Contoh jika IP laptop: `192.168.1.100`
   ```
   exp://192.168.1.100:8081
   ```
4. Tap **"Connect"**
5. ✅ Aplikasi akan load

---

## 🔧 TROUBLESHOOTING

### ❌ "Unable to connect to Metro"
**Solusi:**
1. Pastikan HP dan Laptop di WiFi yang sama
2. Pastikan Firewall tidak block port 8081
3. Coba restart Expo:
   ```powershell
   # Di terminal Expo, tekan Ctrl+C untuk stop
   npx expo start --clear
   ```

### ❌ "Network response timed out"
**Solusi:**
1. Cek IP laptop dengan `ipconfig`
2. Test ping dari HP ke laptop:
   - Install app "Network Utilities" di HP
   - Ping IP laptop
   - Jika gagal = network issue

### ❌ Port 8081 sudah dipakai
**Solusi:**
Expo akan otomatis pindah ke port lain (8082, 8083, dst).
Gunakan port yang tertera di terminal Expo.

### ❌ "Something went wrong"
**Solusi:**
1. Clear cache Expo:
   ```powershell
   npx expo start --clear
   ```
2. Clear cache HP:
   - Buka Expo Go → Settings → Clear Cache
3. Restart HP

---

## 📲 FITUR EXPO GO

### Hot Reload
- Edit code di laptop
- Save file
- ✅ Aplikasi di HP otomatis reload (dalam 1-2 detik)

### Shake to Open Menu
- Shake HP untuk buka Developer Menu
- Pilihan:
  - **Reload**: Manual reload app
  - **Debug Remote JS**: Debug di Chrome
  - **Show Performance Monitor**: Lihat FPS
  - **Toggle Element Inspector**: Inspect UI elements

### Keyboard Shortcuts (di Terminal Expo)
- `r` - Reload app
- `m` - Toggle menu
- `d` - Open dev tools
- `j` - Open debugger
- `c` - Clear cache
- `Ctrl+C` - Stop server

---

## 🎯 TEST KEYBOARD FIX

Setelah aplikasi load di HP:

1. **Buka halaman Login**
2. **Tap pada Email input**
   - ✅ Keyboard muncul
   - ✅ Input **TIDAK** tertutup keyboard
   - ✅ Input otomatis **naik** (KeyboardAvoidingView working)
3. **Ketik email** (contoh: cindy@test.com)
4. **Tap Next** di keyboard
5. **Tap pada Password input**
   - ✅ Focus pindah ke password
   - ✅ Input tetap visible
6. **Ketik password** (contoh: password)
7. **Tap "Masuk ke Dashboard"**
   - ✅ Login berhasil
   - ✅ Navigate ke Home screen

---

## 🌐 ALTERNATIVE: Tunnel Mode (Jika WiFi Berbeda)

Jika HP dan Laptop tidak bisa di WiFi yang sama, gunakan tunnel:

```powershell
npx expo start --tunnel
```

**Note:** Tunnel mode lebih lambat, tapi work tanpa perlu same network.

---

## 📊 INFO JARINGAN SAAT INI

**Expo Server Status:**
- ✅ Running on port 8081
- 🌐 Access via: `exp://[YOUR-IP]:8081`

**To check your IP:**
```powershell
ipconfig | Select-String "IPv4"
```

**To check if Expo is running:**
```powershell
Get-NetTCPConnection -LocalPort 8081 -State Listen
```

---

## 🎉 SELAMAT TESTING!

Jika sudah berhasil load di HP:
- ✅ Test login dengan keyboard fix
- ✅ Navigate ke semua screen (Home, Produk, Transaksi, Report, Profil)
- ✅ Test semua interaksi UI
- ✅ Verifikasi pink premium theme di real device

**Laporkan hasil testing:**
- Apakah keyboard fix working?
- Apakah UI/UX smooth?
- Apakah ada bug atau issue lain?

---

**📝 Notes:**
- Development build, bukan production
- Performa mungkin sedikit lebih lambat (karena dev mode)
- Semua error akan muncul di red screen (untuk debugging)
