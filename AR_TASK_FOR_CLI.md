# AR IMPLEMENTATION TASK — UNTUK CLAUDE CODE EXTENSION

## KONTEKS PROJECT
Ini adalah project Android **Pulse** — sebuah reality sandbox app.
- Path: `C:\Users\acer\AndroidStudioProjects\pulse\`
- Tech: Kotlin, Jetpack Compose, OSMDroid map, Room DB, OkHttp
- Sudah ada: Map screen, AI chat, GPS tracking, creation system (CRUD di database)

## TUGAS
Tambahkan fitur **Surface AR** ke app Pulse Android menggunakan **ARCore + SceneView**.

User bisa:
1. Dari MapScreen, klik tombol "🔮 AR View"
2. Kamera terbuka dengan surface detection
3. Pilih kreasi dari database
4. Tap permukaan (lantai/meja) → kreasi muncul sebagai emoji 3D melayang
5. Tombol "Back" untuk kembali ke map

---

## LANGKAH-LANGKAH IMPLEMENTASI

### STEP 1: Tambah Dependencies

**File: `gradle/libs.versions.toml`**
Tambahkan di `[versions]`:
```
sceneview = "2.3.0"
```
Tambahkan di `[libraries]`:
```
arsceneview = { group = "io.github.sceneview", name = "arsceneview", version.ref = "sceneview" }
```

**File: `app/build.gradle.kts`**
Tambahkan di dependencies:
```kotlin
implementation(libs.arsceneview)
```

### STEP 2: Update AndroidManifest.xml

**File: `app/src/main/AndroidManifest.xml`**
Tambahkan sebelum `<application>`:
```xml
<uses-feature android:name="android.hardware.camera.ar" android:required="true" />
```
Tambahkan di dalam `<application>` (setelah baris `android:networkSecurityConfig`):
```xml
<meta-data android:name="com.google.ar.core" android:value="required" />
```

### STEP 3: Tambah Navigation di MainActivity.kt

**File: `app/src/main/java/com/example/pulse/MainActivity.kt`**
- Import `androidx.navigation.compose.NavHost`, `composable`, `rememberNavController`
- Ganti `MapScreen(viewModel)` dengan NavHost yang punya 2 route:
  - `"map"` → MapScreen (dengan callback `onOpenAR` yang navigate ke "ar")
  - `"ar"` → ARScreen (dengan callback `onBack` yang navigate back)

### STEP 4: Buat ARScreen.kt

**File BARU: `app/src/main/java/com/example/pulse/ui/screens/ARScreen.kt`**

Buat Composable `ARScreen` yang berisi:
- `ARScene` dari SceneView library untuk kamera + surface detection
- Saat user tap pada detected plane → buat `AnchorNode`
- Di anchor tersebut, taruh child node yang menampilkan emoji kreasi (bisa pakai `ViewNode` yang render Compose view, atau `TextNode`)
- Bottom sheet/bar untuk memilih kreasi mana yang mau ditaruh (ambil dari `viewModel.creations`)
- Tombol back di atas
- Warna tema: hitam/gelap + hijau (#00ff88) sesuai Pulse aesthetic

### STEP 5: Update MapScreen.kt

**File: `app/src/main/java/com/example/pulse/ui/screens/MapScreen.kt`**
- Tambah parameter `onOpenAR: () -> Unit`
- Tambah FloatingActionButton atau tombol di UI: "🔮 AR" yang memanggil `onOpenAR()`

---

## CATATAN PENTING

1. **Design style**: Dark theme, warna utama `#00ff88` (hijau Solarpunk), glassmorphism, font Orbitron kalau bisa.
2. **Jangan hapus kode yang sudah ada** — hanya TAMBAH.
3. **Jangan ganti map library** — OSMDroid tetap.
4. **minSdk sudah 26** — aman untuk ARCore (minimal SDK 24).
5. **Permission CAMERA sudah ada** di manifest.
6. Gunakan **SceneView Compose API** (`ARScene` composable), BUKAN yang XML/View lama.

---

## REFERENSI STRUKTUR FILE SAAT INI

```
app/src/main/
├── AndroidManifest.xml
└── java/com/example/pulse/
    ├── MainActivity.kt
    ├── ai/PulseAI.kt
    ├── data/
    │   ├── Creation.kt        (entity: id, name, icon, color, description, prompt, lat, lng, properties, created, creator)
    │   ├── CreationDao.kt
    │   └── PulseDatabase.kt
    ├── ui/
    │   ├── screens/
    │   │   ├── MapScreen.kt    ← MODIFY: tambah tombol AR
    │   │   ├── SettingsScreen.kt
    │   │   └── ARScreen.kt     ← NEW: buat file ini
    │   └── theme/
    └── viewmodel/
        └── PulseViewModel.kt   (sudah punya: creations flow, selectedCreation, chatMessages, dll)
```

## CREATION DATA MODEL (untuk referensi)
```kotlin
data class Creation(
    val id: String,
    val name: String,
    val icon: String,      // emoji seperti "🐉", "⚔️"
    val color: String,     // hex color "#00ff88"
    val description: String,
    val prompt: String,
    val lat: Double,
    val lng: Double,
    val properties: Map<String, Any> = emptyMap(),
    val created: Long,
    val creator: String
)
```

---

Mulai dari Step 1 (dependencies), lalu lanjut Step 2, 3, 4, 5 secara berurutan.
