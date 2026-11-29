# Analisis & Tugas AI Agent: Implementasi Lengkap Modul 12 (Update Profil, Ganti Sandi, & Upload Foto WebP)

**Identitas Mahasiswa:** `2320002-CindyClaudyaLuahambowo`
**Target Jaringan Uji Coba:** Wi-Fi Jayanusa Labor

Bertindaklah sebagai Senior Full-Stack Developer (Laravel 13 + React Native Expo SDK 58+). Tugas Anda adalah mengimplementasikan seluruh fitur **Modul Praktikum 12** secara sempurna, rapi, 0 error TypeScript, dan 0 warning ESLint, sekaligus menerapkan 3 instruksi khusus dari dosen.

---

## BAGIAN A: ANALISIS TEKNIS MODUL 12

1. **Tujuan Utama:** Mengubah tab **Profil** (`src/app/(tabs)/profil.tsx`) dari sekadar tampilan baca-saja (Modul 11) menjadi halaman interaktif untuk:
   * Memperbarui data profil (`name`, `email`, `no_hp`) via `PUT /api/profile`.
   * Mengganti kata sandi dengan verifikasi sandi lama (`current_password`) via `PUT /api/profile/password`.
   * Mengunggah foto profil dari **Kamera** maupun **Galeri** (`expo-image-picker`) via `POST /api/profile/photo`.
2. **Keamanan & Optimasi Server-Side (Laravel 13 + PHP GD):**
   * Validasi MIME ketat (`image/jpeg`, `image/png`, `image/webp`) dan ukuran maksimal **5 MB (`5120 KB`)**.
   * `ProfilePhotoService` otomatis memperbaiki orientasi EXIF kamera HP, melakukan *center-crop* 1:1, *resize* maksimal `512x512 px`, mengonversi ke `.webp` (kualitas 80, ukuran ~25–65 KB), lalu menghapus foto lama agar *storage* tidak penuh.
   * Wajib menggunakan metode `POST` (bukan `PUT`) untuk upload `multipart/form-data` agar PHP memproses `$_FILES` dengan benar.
3. **Krusial — Kompatibilitas Expo SDK 58+ (`expo/fetch`):**
   * Sesuai **Bagian E** modul, `fetch()` global di Expo SDK 58+ menolak format objek `{ uri, name, type }` pada `FormData` dan memunculkan error `Unsupported FormDataPart implementation`.
   * **Solusi langsung diterapkan di bawah ini:** Pasang `expo-file-system` dan gunakan `new File(asset.uri)` pada `uploadProfilePhotoApi` sejak awal agar langsung sukses tanpa error.
4. **Sinkronisasi Otomatis Antar-Tab:**
   * Menggunakan `useFocusEffect` (dari `expo-router`) di `profil.tsx` dan `home.tsx` agar perubahan nama, email, atau foto profil langsung ter-refresh tanpa perlu restart aplikasi.
5. **3 Instruksi Khusus Dosen yang Wajib Diterapkan:**
   * **Koneksi Jaringan:** Laptop dan HP wajib tersambung ke jaringan **Wi-Fi Jayanusa Labor**, lalu cek IPv4 laptop (`ipconfig`) dan pasang pada `src/config/api.ts`.
   * **Format `app.json`:** Ubah nama aplikasi di `app.json` menjadi **`2320002-CindyClaudyaLuahambowo`**.
   * **Eksekusi Server:** Jalankan `php artisan serve --host=0.0.0.0 --port=8000` (perhatikan: `serve`, bukan `server`) dan `npx expo start`.

---

## BAGIAN B: IMPLEMENTASI SISI BACKEND (LARAVEL 13)

### Prasyarat Lingkungan PHP (Cek di Terminal Backend)
1. Jalankan `php -m` dan pastikan ekstensi **`gd`** aktif.
2. Pastikan di `php.ini` (Laragon) nilai `upload_max_filesize = 8M` dan `post_max_size = 10M` agar upload foto sampai 5 MB tidak ditolak PHP.

### Langkah B.1: Aktifkan Storage Link
Jalankan di terminal folder proyek Backend Laravel:
```bash
php artisan storage:link
```

### Langkah B.2: Buat `app/Services/ProfilePhotoService.php`
Buat folder `app/Services` jika belum ada, lalu buat file `app/Services/ProfilePhotoService.php`:
```php
<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class ProfilePhotoService
{
    /**
     * Validasi binary gambar, auto-rotate EXIF kamera, crop 1:1 maks 512x512 px,
     * konversi ke format WebP ringan, lalu hapus foto profil lama dari disk.
     */
    public function storeAndOptimize(UploadedFile $file, User $user): string
    {
        if (! extension_loaded('gd')) {
            throw new RuntimeException('Ekstensi PHP GD belum aktif di server.');
        }

        $rawBinary = file_get_contents($file->getRealPath());
        if ($rawBinary === false) {
            throw new RuntimeException('Gagal membaca file gambar yang diunggah.');
        }

        $sourceImage = @imagecreatefromstring($rawBinary);
        if ($sourceImage === false) {
            throw new RuntimeException('Isi file bukan gambar yang valid atau file rusak.');
        }

        // 1. Perbaiki rotasi otomatis foto portrait dari kamera HP (EXIF)
        $sourceImage = $this->fixExifOrientation($sourceImage, $file);

        $origWidth  = imagesx($sourceImage);
        $origHeight = imagesy($sourceImage);

        // 2. Center-crop persegi (1:1) & perkecil maksimal 512x512 px
        $cropSize   = min($origWidth, $origHeight);
        $srcX       = (int) floor(($origWidth - $cropSize) / 2);
        $srcY       = (int) floor(($origHeight - $cropSize) / 2);
        $targetSize = min($cropSize, 512);

        $canvas = imagecreatetruecolor($targetSize, $targetSize);
        imagealphablending($canvas, false);
        imagesavealpha($canvas, true);
        $transparent = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
        imagefilledrectangle($canvas, 0, 0, $targetSize, $targetSize, $transparent);

        imagecopyresampled(
            $canvas,
            $sourceImage,
            0,
            0,
            $srcX,
            $srcY,
            $targetSize,
            $targetSize,
            $cropSize,
            $cropSize
        );

        // 3. Konversi & kompres ke format WebP (kualitas 80 -> ukuran sangat ringan)
        ob_start();
        if (function_exists('imagewebp')) {
            imagewebp($canvas, null, 80);
            $extension = 'webp';
        } else {
            imagejpeg($canvas, null, 82);
            $extension = 'jpg';
        }
        $optimizedBinary = ob_get_clean();

        unset($sourceImage, $canvas);

        if ($optimizedBinary === false || $optimizedBinary === '') {
            throw new RuntimeException('Gagal mengonversi foto profil di server.');
        }

        // 4. Simpan ke storage/app/public/profiles/
        $relativePath = sprintf('profiles/user_%d_%d.%s', $user->id, time(), $extension);
        Storage::disk('public')->put($relativePath, $optimizedBinary);

        // 5. Hapus foto profil lama jika ada agar ruang server tetap bersih
        if (! empty($user->foto) && Storage::disk('public')->exists($user->foto)) {
            Storage::disk('public')->delete($user->foto);
        }

        return $relativePath;
    }

    private function fixExifOrientation(\GdImage $image, UploadedFile $file): \GdImage
    {
        if (! function_exists('exif_read_data')) {
            return $image;
        }

        $mime = strtolower((string) $file->getMimeType());
        if (! in_array($mime, ['image/jpeg', 'image/jpg'], true)) {
            return $image;
        }

        $exif = @exif_read_data($file->getRealPath());
        $orientation = $exif['Orientation'] ?? 1;

        return match ($orientation) {
            3 => imagerotate($image, 180, 0) ?: $image,
            6 => imagerotate($image, -90, 0) ?: $image,
            8 => imagerotate($image, 90, 0) ?: $image,
            default => $image,
        };
    }
}
```

### Langkah B.3: Buat `app/Http/Controllers/Api/ProfileController.php`
```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ProfilePhotoService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Throwable;

class ProfileController extends Controller
{
    public function __construct(private ProfilePhotoService $photoService)
    {
    }

    // 1. Update Nama, Email, dan Nomor HP
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name'  => 'required|string|max:255',
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($user->id),
            ],
            'no_hp' => 'required|string|max:20',
        ], [
            'name.required'  => 'Nama lengkap wajib diisi.',
            'email.required' => 'Alamat email wajib diisi.',
            'email.email'    => 'Format alamat email tidak valid.',
            'email.unique'   => 'Email ini sudah dipakai akun lain.',
            'no_hp.required' => 'Nomor HP wajib diisi.',
        ]);

        $user->update([
            'name'  => $validated['name'],
            'email' => $validated['email'],
            'no_hp' => $validated['no_hp'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Data profil berhasil diperbarui.',
            'user'    => $user->fresh(),
        ], 200);
    }

    // 2. Ganti Kata Sandi dengan Verifikasi Kata Sandi Lama
    public function updatePassword(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'current_password' => 'required|string',
            'password'         => 'required|string|min:6|confirmed',
        ], [
            'current_password.required' => 'Kata sandi saat ini wajib diisi.',
            'password.required'         => 'Kata sandi baru wajib diisi.',
            'password.min'              => 'Kata sandi baru minimal 6 karakter.',
            'password.confirmed'        => 'Konfirmasi kata sandi baru tidak cocok.',
        ]);

        if (! Hash::check($validated['current_password'], $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Kata sandi saat ini yang Anda masukkan salah.',
            ], 422);
        }

        // Cast 'hashed' di Model User otomatis mengenkripsi password baru
        $user->update([
            'password' => $validated['password'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Kata sandi berhasil diperbarui.',
        ], 200);
    }

    // 3. Upload & Konversi Foto Profil (Validasi MIME ketat & Maksimal 5 MB)
    public function updatePhoto(Request $request)
    {
        $request->validate([
            'foto' => [
                'required',
                'file',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'mimetypes:image/jpeg,image/png,image/webp',
                'max:5120', // 5120 KB = 5 MB
            ],
        ], [
            'foto.required'  => 'Silakan pilih foto profil terlebih dahulu.',
            'foto.image'     => 'File yang diunggah harus berupa gambar.',
            'foto.mimes'     => 'Ekstensi gambar hanya mendukung JPG, JPEG, PNG, atau WebP.',
            'foto.mimetypes' => 'Tipe MIME file tidak diizinkan oleh server.',
            'foto.max'       => 'Ukuran foto maksimal adalah 5 MB.',
        ]);

        $user = $request->user();

        try {
            $relativePath = $this->photoService->storeAndOptimize(
                $request->file('foto'),
                $user
            );

            $user->update([
                'foto' => $relativePath,
            ]);

            return response()->json([
                'success'  => true,
                'message'  => 'Foto profil berhasil diunggah dan dioptimasi.',
                'user'     => $user->fresh(),
                'foto_url' => $request->getSchemeAndHttpHost() . '/storage/' . $relativePath,
            ], 200);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage() ?: 'Gagal memproses foto profil.',
            ], 422);
        }
    }
}
```

### Langkah B.4: Perbarui `routes/api.php`
Tambahkan 3 rute baru di dalam grup `auth:sanctum` dan hapus impor `Illuminate\Http\Request` jika tidak dipakai:
```php
<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProfileController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::put('/profile', [ProfileController::class, 'updateProfile']);
    Route::put('/profile/password', [ProfileController::class, 'updatePassword']);
    Route::post('/profile/photo', [ProfileController::class, 'updatePhoto']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
```

---

## BAGIAN C: IMPLEMENTASI SISI FRONTEND (REACT NATIVE EXPO)

### Langkah C.1: Instalasi `expo-image-picker` & `expo-file-system`
Jalankan perintah ini di terminal folder proyek React Native:
```bash
npx expo install expo-image-picker expo-file-system
```
*(Paket `expo-file-system` langsung dipasang agar error `Unsupported FormDataPart implementation` pada Expo SDK 58+ tidak terjadi).*

### Langkah C.2: Perbarui `app.json` (Format Identitas Mahasiswa + Plugin Kamera/Galeri)
Buka `app.json`, lalu lakukan 2 perubahan berikut:
1. Ubah properti `"name"` dan `"slug"` sesuai perintah dosen dengan format `"nim-namalengkap"`:
   * `"name": "2320002-CindyClaudyaLuahambowo"`
   * `"slug": "2320002-cindyclaudyaluahambowo"`
2. Tambahkan plugin `expo-image-picker` di dalam array `"plugins"`:
```json
{
  "expo": {
    "name": "2320002-CindyClaudyaLuahambowo",
    "slug": "2320002-cindyclaudyaluahambowo",
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "backgroundColor": "#208AEF",
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 76
        }
      ],
      [
        "expo-image-picker",
        {
          "photosPermission": "Aplikasi membutuhkan akses galeri untuk memilih foto profil Anda.",
          "cameraPermission": "Aplikasi membutuhkan akses kamera untuk mengambil foto profil secara langsung.",
          "microphonePermission": false
        }
      ]
    ]
  }
}
```
*(Catatan untuk AI Agent: Pertahankan properti lain yang sudah ada di `app.json` seperti `version`, `orientation`, `icon`, `scheme`, `ios`, `android`, `web`, dan `experiments` — hanya ubah `name`, `slug`, dan tambahkan plugin `expo-image-picker`).*

### Langkah C.3: Perbarui `src/config/api.ts`
Tambahkan `API_ORIGIN`, 3 endpoint profil, dan helper `getStorageImageUrl()`.
**WAJIB:** Cek alamat IPv4 laptop saat tersambung ke **Wi-Fi Jayanusa Labor** (jalankan `ipconfig` di CMD/PowerShell), lalu ganti `<IP_WIFI_JAYANUSA_LABOR>` dengan IPv4 tersebut:
```typescript
// Ganti dengan IPv4 laptop pada jaringan Wi-Fi Jayanusa Labor (cek via `ipconfig`)
export const API_BASE_URL = "http://<IP_WIFI_JAYANUSA_LABOR>:8000/api";
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/login`,
  REGISTER: `${API_BASE_URL}/register`,
  PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PASSWORD: `${API_BASE_URL}/profile/password`,
  UPDATE_PHOTO: `${API_BASE_URL}/profile/photo`,
  LOGOUT: `${API_BASE_URL}/logout`,
};

export function getStorageImageUrl(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${API_ORIGIN}/storage/${path.replace(/^\/+/, "")}`;
}
```

### Langkah C.4: Perbarui `src/services/authService.ts`
Tambahkan impor `File` (dari `expo-file-system`) dan `Platform` (dari `react-native`), tambahkan interface baru, dan sisipkan 5 fungsi baru di bagian bawah file (tetap pertahankan fungsi `loginApi`, `registerApi`, `logoutApi`, `saveAuthSession`, `getAuthSession`, dan `clearAuthSession` yang sudah ada).

**Tambahan di bagian atas `src/services/authService.ts`:**
```typescript
import { API_ENDPOINTS } from "@/config/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { File } from "expo-file-system";
import { Platform } from "react-native";

export interface UpdateProfilePayload {
  name: string;
  email: string;
  no_hp: string;
}

export interface UpdatePasswordPayload {
  current_password: string;
  password: string;
  password_confirmation: string;
}

export interface ProfileResponse {
  success: boolean;
  message?: string;
  user: UserData;
  foto_url?: string;
}

export interface BasicMessageResponse {
  success: boolean;
  message: string;
}

export interface PhotoUploadAsset {
  uri: string;
  fileName?: string | null;
  mimeType?: string | null;
}
```

**Tambahan di bagian paling bawah `src/services/authService.ts` (sudah menerapkan perbaikan Bagian E `new File(asset.uri)`):**
```typescript
// 5. Ambil Profil Terbaru dari Server Laravel
export async function fetchProfileApi(token: string): Promise<ProfileResponse> {
  try {
    const response = await fetch(API_ENDPOINTS.PROFILE, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return await handleApiResponse<ProfileResponse>(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Tidak dapat terhubung ke server Laravel. Periksa koneksi Wi-Fi Anda.",
      );
    }
    throw error;
  }
}

// 6. Perbarui Nama, Email, dan Nomor HP
export async function updateProfileApi(
  token: string,
  payload: UpdateProfilePayload,
): Promise<ProfileResponse> {
  try {
    const response = await fetch(API_ENDPOINTS.UPDATE_PROFILE, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await handleApiResponse<ProfileResponse>(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Gagal menghubungi server saat menyimpan profil. Cek koneksi Wi-Fi.",
      );
    }
    throw error;
  }
}

// 7. Ganti Kata Sandi
export async function updatePasswordApi(
  token: string,
  payload: UpdatePasswordPayload,
): Promise<BasicMessageResponse> {
  try {
    const response = await fetch(API_ENDPOINTS.UPDATE_PASSWORD, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await handleApiResponse<BasicMessageResponse>(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Gagal menghubungi server saat mengganti kata sandi. Cek koneksi Wi-Fi.",
      );
    }
    throw error;
  }
}

// 8. Upload Foto Profil (FormData Multipart — Expo SDK 58+ Compatible)
export async function uploadProfilePhotoApi(
  token: string,
  asset: PhotoUploadAsset,
): Promise<ProfileResponse> {
  try {
    const formData = new FormData();
    const fallbackExt =
      asset.mimeType === "image/png"
        ? "png"
        : asset.mimeType === "image/webp"
          ? "webp"
          : "jpg";
    const fileName = asset.fileName || `profile_${Date.now()}.${fallbackExt}`;

    if (Platform.OS === "web") {
      const blobResponse = await fetch(asset.uri);
      const blob = await blobResponse.blob();
      formData.append("foto", blob, fileName);
    } else {
      const file = new File(asset.uri);
      formData.append("foto", file);
    }

    // Jangan tulis header "Content-Type" manual saat mengirim FormData
    const response = await fetch(API_ENDPOINTS.UPDATE_PHOTO, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    return await handleApiResponse<ProfileResponse>(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Gagal mengunggah foto ke server. Pastikan server menyala (--host=0.0.0.0).",
      );
    }
    throw error;
  }
}

// 9. Perbarui Data User Tersimpan di AsyncStorage Tanpa Menghapus Token
export async function updateStoredUser(user: UserData): Promise<void> {
  await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}
```

### Langkah C.5: Perbarui `src/styles/tabStyles.ts`
Perbarui style `profileAvatar` dan tambahkan seluruh style baru berikut di dalam `StyleSheet.create({ ... })`:
```typescript
  profileAvatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: "#EFF6FF",
    borderWidth: 2,
    borderColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    overflow: "hidden",
    position: "relative",
  },
  // ... (biarkan logoutButton dan logoutButtonText tetap)
  profileHeaderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  profileAvatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarOverlayLoading: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  photoActionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
    width: "100%",
  },
  photoActionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    borderRadius: 12,
    height: 40,
  },
  photoActionButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2563EB",
  },
  photoHintText: {
    fontSize: 11.5,
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
  },
  segmentContainer: {
    flexDirection: "row",
    backgroundColor: "#E2E8F0",
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  segmentButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 40,
    borderRadius: 10,
  },
  segmentButtonActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
  },
  segmentTextActive: {
    color: "#2563EB",
    fontWeight: "700",
  },
  formGroup: {
    marginBottom: 14,
  },
  formLabel: {
    fontSize: 12.5,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  inputIcon: {
    marginRight: 9,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: "#0F172A",
  },
  eyeToggle: {
    paddingLeft: 8,
    paddingVertical: 4,
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#2563EB",
    borderRadius: 13,
    height: 48,
    marginTop: 4,
  },
  saveButtonDisabled: {
    opacity: 0.65,
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
```

### Langkah C.6: Perbarui `src/app/(tabs)/profil.tsx`
Ganti seluruh isi `src/app/(tabs)/profil.tsx` dengan kode lengkap berikut:
```tsx
import { getStorageImageUrl } from "@/config/api";
import {
  clearAuthSession,
  fetchProfileApi,
  getAuthSession,
  logoutApi,
  updatePasswordApi,
  updateProfileApi,
  updateStoredUser,
  uploadProfilePhotoApi,
  UserData,
} from "@/services/authService";
import { tabStyles } from "@/styles/tabStyles";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

export default function ProfilScreen() {
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState<"profil" | "password">("profil");

  // State Form Update Profil
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [noHp, setNoHp] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // State Form Ganti Kata Sandi
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  // State Upload Foto Profil & Logout
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [loadingLogout, setLoadingLogout] = useState(false);

  const fillProfileForm = (u: UserData) => {
    setUser(u);
    setName(u.name || "");
    setEmail(u.email || "");
    setNoHp(u.no_hp || "");
  };

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getAuthSession().then(async (session) => {
        if (!session || !active) return;
        fillProfileForm(session.user);

        // Sinkronisasi diam-diam dengan data terbaru di server Laravel
        try {
          const fresh = await fetchProfileApi(session.token);
          if (active && fresh.user) {
            fillProfileForm(fresh.user);
            await updateStoredUser(fresh.user);
          }
        } catch {
          // Jika offline sementara, tetap tampilkan cache AsyncStorage
        }
      });

      return () => {
        active = false;
      };
    }, []),
  );

  // Fungsi Pilih Foto: Kamera Langsung atau Galeri HP
  const handlePickPhoto = async (source: "camera" | "gallery") => {
    try {
      if (source === "camera") {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            "Izin Kamera Ditolak",
            "Aktifkan izin kamera pada pengaturan HP agar dapat mengambil foto.",
          );
          return;
        }
      } else {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            "Izin Galeri Ditolak",
            "Aktifkan izin galeri pada pengaturan HP untuk memilih foto.",
          );
          return;
        }
      }

      const pickerOptions: ImagePicker.ImagePickerOptions = {
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      };

      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync(pickerOptions)
          : await ImagePicker.launchImageLibraryAsync(pickerOptions);

      if (result.canceled || !result.assets?.[0]) {
        return;
      }

      const asset = result.assets[0];
      if (asset.fileSize && asset.fileSize > MAX_PHOTO_BYTES) {
        Alert.alert(
          "Ukuran Foto Terlalu Besar",
          "Ukuran maksimal foto yang diperbolehkan adalah 5 MB.",
        );
        return;
      }

      const session = await getAuthSession();
      if (!session?.token) {
        Alert.alert("Sesi Habis", "Silakan login kembali.");
        router.replace("/login");
        return;
      }

      setUploadingPhoto(true);
      const res = await uploadProfilePhotoApi(session.token, {
        uri: asset.uri,
        fileName: asset.fileName,
        mimeType: asset.mimeType,
      });

      fillProfileForm(res.user);
      await updateStoredUser(res.user);
      Alert.alert(
        "Berhasil",
        res.message || "Foto profil berhasil diperbarui.",
      );
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Gagal mengunggah foto profil.";
      Alert.alert("Upload Foto Gagal", msg);
    } finally {
      setUploadingPhoto(false);
    }
  };

  // Fungsi Simpan Update Profil (Nama, Email, Nomor HP)
  const handleSaveProfile = async () => {
    if (!name.trim() || !email.trim() || !noHp.trim()) {
      Alert.alert("Input Belum Lengkap", "Nama, email, dan nomor HP wajib diisi.");
      return;
    }

    setSavingProfile(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }

      const res = await updateProfileApi(session.token, {
        name: name.trim(),
        email: email.trim(),
        no_hp: noHp.trim(),
      });

      fillProfileForm(res.user);
      await updateStoredUser(res.user);
      Alert.alert("Berhasil", res.message || "Profil berhasil diperbarui.");
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Gagal memperbarui data profil.";
      Alert.alert("Update Profil Gagal", msg);
    } finally {
      setSavingProfile(false);
    }
  };

  // Fungsi Simpan Kata Sandi Baru
  const handleSavePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert(
        "Input Belum Lengkap",
        "Semua kolom kata sandi wajib diisi.",
      );
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert(
        "Kata Sandi Lemah",
        "Kata sandi baru minimal terdiri dari 6 karakter.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert(
        "Konfirmasi Tidak Cocok",
        "Konfirmasi kata sandi baru tidak sama.",
      );
      return;
    }

    setSavingPassword(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }

      const res = await updatePasswordApi(session.token, {
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      Alert.alert("Berhasil", res.message);
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Gagal memperbarui kata sandi.";
      Alert.alert("Ganti Kata Sandi Gagal", msg);
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    setLoadingLogout(true);
    try {
      const session = await getAuthSession();
      if (session?.token) {
        await logoutApi(session.token);
      }
      await clearAuthSession();
      router.replace("/login");
    } finally {
      setLoadingLogout(false);
    }
  };

  const photoUrl = getStorageImageUrl(user?.foto);

  return (
    <KeyboardAvoidingView
      style={tabStyles.screenContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={tabStyles.screenContainer}
        contentContainerStyle={tabStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Kartu Header Avatar + Tombol Kamera & Galeri */}
        <View style={tabStyles.profileHeaderCard}>
          <View style={tabStyles.profileAvatar}>
            {photoUrl ? (
              <Image
                source={{ uri: photoUrl }}
                style={tabStyles.profileAvatarImage}
                contentFit="cover"
                transition={200}
              />
            ) : (
              <Ionicons name="person" size={40} color="#2563EB" />
            )}
            {uploadingPhoto && (
              <View style={tabStyles.avatarOverlayLoading}>
                <ActivityIndicator color="#FFFFFF" />
              </View>
            )}
          </View>

          <Text style={tabStyles.sectionTitle}>
            {user?.name || "Profil Pengguna"}
          </Text>
          <Text style={tabStyles.sectionSubtitle}>
            {user?.email || "-"}
          </Text>

          <View style={tabStyles.photoActionRow}>
            <TouchableOpacity
              style={tabStyles.photoActionButton}
              activeOpacity={0.8}
              disabled={uploadingPhoto}
              onPress={() => handlePickPhoto("camera")}
            >
              <Ionicons name="camera-outline" size={18} color="#2563EB" />
              <Text style={tabStyles.photoActionButtonText}>Kamera</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={tabStyles.photoActionButton}
              activeOpacity={0.8}
              disabled={uploadingPhoto}
              onPress={() => handlePickPhoto("gallery")}
            >
              <Ionicons name="images-outline" size={18} color="#2563EB" />
              <Text style={tabStyles.photoActionButtonText}>Galeri</Text>
            </TouchableOpacity>
          </View>

          <Text style={tabStyles.photoHintText}>
            JPG/PNG/WebP • Maks 5 MB • Otomatis dikonversi ke WebP ringan
          </Text>
        </View>

        {/* Switcher 2 Tab: Data Profil & Ganti Sandi */}
        <View style={tabStyles.segmentContainer}>
          <TouchableOpacity
            style={[
              tabStyles.segmentButton,
              activeTab === "profil" && tabStyles.segmentButtonActive,
            ]}
            onPress={() => setActiveTab("profil")}
          >
            <Ionicons
              name="person-circle-outline"
              size={18}
              color={activeTab === "profil" ? "#2563EB" : "#64748B"}
            />
            <Text
              style={[
                tabStyles.segmentText,
                activeTab === "profil" && tabStyles.segmentTextActive,
              ]}
            >
              Data Profil
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              tabStyles.segmentButton,
              activeTab === "password" && tabStyles.segmentButtonActive,
            ]}
            onPress={() => setActiveTab("password")}
          >
            <Ionicons
              name="key-outline"
              size={18}
              color={activeTab === "password" ? "#2563EB" : "#64748B"}
            />
            <Text
              style={[
                tabStyles.segmentText,
                activeTab === "password" && tabStyles.segmentTextActive,
              ]}
            >
              Ganti Sandi
            </Text>
          </TouchableOpacity>
        </View>

        {/* Form Aktif Sesuai Tab */}
        {activeTab === "profil" ? (
          <View style={tabStyles.card}>
            <View style={tabStyles.formGroup}>
              <Text style={tabStyles.formLabel}>Nama Lengkap</Text>
              <View style={tabStyles.inputWrapper}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color="#64748B"
                  style={tabStyles.inputIcon}
                />
                <TextInput
                  style={tabStyles.textInput}
                  placeholder="Nama lengkap Anda"
                  placeholderTextColor="#94A3B8"
                  editable={!savingProfile}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>

            <View style={tabStyles.formGroup}>
              <Text style={tabStyles.formLabel}>Alamat Email</Text>
              <View style={tabStyles.inputWrapper}>
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color="#64748B"
                  style={tabStyles.inputIcon}
                />
                <TextInput
                  style={tabStyles.textInput}
                  placeholder="nama@kampus.ac.id"
                  placeholderTextColor="#94A3B8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!savingProfile}
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            <View style={tabStyles.formGroup}>
              <Text style={tabStyles.formLabel}>Nomor HP / WhatsApp</Text>
              <View style={tabStyles.inputWrapper}>
                <Ionicons
                  name="call-outline"
                  size={18}
                  color="#64748B"
                  style={tabStyles.inputIcon}
                />
                <TextInput
                  style={tabStyles.textInput}
                  placeholder="081234567890"
                  placeholderTextColor="#94A3B8"
                  keyboardType="phone-pad"
                  editable={!savingProfile}
                  value={noHp}
                  onChangeText={setNoHp}
                />
              </View>
            </View>

            <TouchableOpacity
              style={[
                tabStyles.saveButton,
                savingProfile && tabStyles.saveButtonDisabled,
              ]}
              activeOpacity={0.85}
              disabled={savingProfile}
              onPress={handleSaveProfile}
            >
              {savingProfile ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="save-outline" size={18} color="#FFFFFF" />
                  <Text style={tabStyles.saveButtonText}>
                    Simpan Perubahan Profil
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        ) : (
          <View style={tabStyles.card}>
            <View style={tabStyles.formGroup}>
              <Text style={tabStyles.formLabel}>Kata Sandi Saat Ini</Text>
              <View style={tabStyles.inputWrapper}>
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color="#64748B"
                  style={tabStyles.inputIcon}
                />
                <TextInput
                  style={tabStyles.textInput}
                  placeholder="Masukkan kata sandi lama"
                  placeholderTextColor="#94A3B8"
                  secureTextEntry={!showCurrent}
                  autoCapitalize="none"
                  editable={!savingPassword}
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                />
                <TouchableOpacity
                  style={tabStyles.eyeToggle}
                  onPress={() => setShowCurrent(!showCurrent)}
                >
                  <Ionicons
                    name={showCurrent ? "eye-off-outline" : "eye-outline"}
                    size={18}
                    color="#64748B"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={tabStyles.formGroup}>
              <Text style={tabStyles.formLabel}>Kata Sandi Baru</Text>
              <View style={tabStyles.inputWrapper}>
                <Ionicons
                  name="key-outline"
                  size={18}
                  color="#64748B"
                  style={tabStyles.inputIcon}
                />
                <TextInput
                  style={tabStyles.textInput}
                  placeholder="Minimal 6 karakter"
                  placeholderTextColor="#94A3B8"
                  secureTextEntry={!showNew}
                  autoCapitalize="none"
                  editable={!savingPassword}
                  value={newPassword}
                  onChangeText={setNewPassword}
                />
                <TouchableOpacity
                  style={tabStyles.eyeToggle}
                  onPress={() => setShowNew(!showNew)}
                >
                  <Ionicons
                    name={showNew ? "eye-off-outline" : "eye-outline"}
                    size={18}
                    color="#64748B"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={tabStyles.formGroup}>
              <Text style={tabStyles.formLabel}>Konfirmasi Kata Sandi Baru</Text>
              <View style={tabStyles.inputWrapper}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color="#64748B"
                  style={tabStyles.inputIcon}
                />
                <TextInput
                  style={tabStyles.textInput}
                  placeholder="Ulangi kata sandi baru"
                  placeholderTextColor="#94A3B8"
                  secureTextEntry={!showConfirm}
                  autoCapitalize="none"
                  editable={!savingPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
                <TouchableOpacity
                  style={tabStyles.eyeToggle}
                  onPress={() => setShowConfirm(!showConfirm)}
                >
                  <Ionicons
                    name={showConfirm ? "eye-off-outline" : "eye-outline"}
                    size={18}
                    color="#64748B"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[
                tabStyles.saveButton,
                savingPassword && tabStyles.saveButtonDisabled,
              ]}
              activeOpacity={0.85}
              disabled={savingPassword}
              onPress={handleSavePassword}
            >
              {savingPassword ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="shield-checkmark-outline" size={18} color="#FFFFFF" />
                  <Text style={tabStyles.saveButtonText}>
                    Perbarui Kata Sandi
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={tabStyles.logoutButton}
          activeOpacity={0.8}
          onPress={handleLogout}
          disabled={loadingLogout}
        >
          {loadingLogout ? (
            <ActivityIndicator color="#DC2626" />
          ) : (
            <>
              <Ionicons name="log-out-outline" size={20} color="#DC2626" />
              <Text style={tabStyles.logoutButtonText}>Keluar dari Akun</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
```

### Langkah C.7: Perbarui `src/app/(tabs)/home.tsx`
Ganti `useEffect` menjadi `useFocusEffect` + `useCallback` agar data user di Beranda otomatis sinkron setiap kali kembali dari tab Profil:
```tsx
import { getAuthSession, UserData } from "@/services/authService";
import { homeStyles } from "@/styles/homeStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
// ... (import react-native dan safe-area-context tetap sama)

export default function HomeScreen() {
  const [user, setUser] = useState<UserData | null>(null);

  useFocusEffect(
    useCallback(() => {
      getAuthSession().then((session) => {
        if (session) setUser(session.user);
      });
    }, []),
  );
  // ... (sisa kode HomeScreen tetap sama)
}
```

---

## BAGIAN D: VERIFIKASI, JARINGAN JAYANUSA LABOR, & EKSEKUSI SERVER

Jalankan urutan verifikasi berikut dan pastikan **0 error & 0 warning**:

1. **Verifikasi Backend (Laravel 13):**
   ```bash
   php artisan route:list --path=api
   ```
   *(Pastikan muncul tepat 7 rute: `register`, `login`, `GET profile`, `PUT profile`, `PUT profile/password`, `POST profile/photo`, `logout`).*

2. **Verifikasi Frontend (React Native Expo):**
   ```bash
   npx tsc --noEmit
   npx expo lint
   ```
   *(Perbaiki segera jika ada error atau warning).*

3. **Koneksi Jaringan Jayanusa Labor & Update IP:**
   * Hubungkan **Laptop dan HP** ke jaringan **Wi-Fi Jayanusa Labor**.
   * Jalankan `ipconfig` di terminal laptop untuk membaca IPv4 pada adapter Wi-Fi, lalu perbarui `API_BASE_URL` di `src/config/api.ts`.

4. **Jalankan Server Backend & Frontend Bersamaan:**
   * **Terminal 1 (Folder Backend Laravel):**
     ```bash
     php artisan serve --host=0.0.0.0 --port=8000
     ```
   * **Terminal 2 (Folder Frontend React Native):**
     ```bash
     npx expo start
     ```

5. **Checklist Uji Coba Akhir:**
   * [ ] `app.json` sudah bernama `2320002-CindyClaudyaLuahambowo`.
   * [ ] Update Nama/Email/Nomor HP tersimpan ke MySQL dan langsung berubah di tab **Home**.
   * [ ] Ganti Kata Sandi menolak jika sandi lama salah (HTTP 422), dan berhasil login ulang dengan sandi baru.
   * [ ] Upload Foto via **Kamera** dan **Galeri** berhasil tanpa error `Unsupported FormDataPart implementation`, file di `storage/app/public/profiles/` berformat `.webp` ringan, foto lama terhapus otomatis, dan avatar langsung tampil di layar HP.