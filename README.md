# BekalKampus - Portal Informasi Akademik, Beasiswa & Kompetisi Mahasiswa

![Laravel](https://img.shields.io/badge/Laravel-11%2F12-FF2D20?logo=laravel&logoColor=white)
![Sanctum](https://img.shields.io/badge/Auth-Laravel_Sanctum-FF2D20)
![Next.js](https://img.shields.io/badge/Next.js-App_Router-0284C7?logo=nextdotjs&logoColor=white&labelColor=1E293B)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-v5-5A0EF8)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16_Alpine-4169E1?logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

**BekalKampus** adalah aplikasi web *full-stack* untuk berbagi informasi akademik, beasiswa, dan kompetisi mahasiswa. Proyek ini dibuat sebagai **technical test Programmer untuk PT. Garuda Cyber Indonesia**.

Arsitekturnya *decoupled*: **REST API Laravel** terpisah penuh dari **frontend Next.js (App Router, SSR)**, dan seluruh layanan (PostgreSQL, Laravel, Next.js) diorkestrasi dengan **Docker Compose**.

---

## Daftar Isi
1. [Fitur Utama](#1-fitur-utama)
2. [Arsitektur Alur Kerja](#2-arsitektur-alur-kerja)
3. [Keputusan Teknis (Engineering Highlights)](#3-keputusan-teknis-engineering-highlights)
4. [Daftar Endpoint REST API](#4-daftar-endpoint-rest-api)
5. [Struktur Repositori](#5-struktur-repositori)
6. [Panduan Instalasi & Menjalankan Aplikasi](#6-panduan-instalasi--menjalankan-aplikasi)
7. [Kredensial Akun Demo](#7-kredensial-akun-demo)
8. [Stack Teknologi](#8-stack-teknologi)

---

## 1. Fitur Utama

| Modul | Fungsionalitas |
| :--- | :--- |
| **Autentikasi** | Sign Up, Sign In, Sign Out berbasis token (Laravel Sanctum Bearer Token) |
| **Manajemen Post (CRUD)** | Daftar post dengan **pagination server-side**, detail, buat, edit, dan hapus (wajib login) |
| **Otorisasi Kepemilikan** | Edit dan hapus hanya untuk pemilik post (ditegakkan di backend lewat `PostPolicy`, respons **403**) |
| **Validasi & Error Konsisten** | Validasi lewat Form Request (**422**), seluruh error API berformat JSON seragam (401, 403, 404, 405, 422) |
| **Info Lebih Lanjut** | URL eksternal di dalam konten post diekstrak menjadi tombol aksi tanpa mengubah skema database |
| **UI** | Komponen **DaisyUI**: navbar, kartu post, modal konfirmasi hapus, alert, dan form |

---

## 2. Arsitektur Alur Kerja

```text
┌──────────────────────────────────────────────────────────────────────┐
│  1. BROWSER CLIENT                         http://localhost:3000     │
│     Halaman SSR + Server Actions (form login, buat/edit/hapus post)  │
└──────────────────────────────┬───────────────────────────────────────┘
                               │  HTTP (cookie HttpOnly `token`)
                               ▼
┌──────────────────────────────────────────────────────────────────────┐
│  2. NEXT.JS SERVER (App Router, React Server Components)             │
│     • API client `server-only` (tidak pernah dibundel ke browser)    │
│     • Token Sanctum disimpan di cookie HttpOnly `token`              │
│     • Proxy (proxy.ts) menjaga rute terproteksi                      │
└──────────────────────────────┬───────────────────────────────────────┘
                               │  Jaringan internal Docker
                               │  API_INTERNAL_URL=http://laravel:8000/api
                               │  Authorization: Bearer <token>
                               ▼
┌──────────────────────────────────────────────────────────────────────┐
│  3. LARAVEL REST API                       http://localhost:8000/api │
│     Form Request · Sanctum · Policy · API Resource · Eloquent ORM    │
└──────────────────────────────┬───────────────────────────────────────┘
                               │  DB_HOST=postgres
                               │  DB_DATABASE=garuda_cyber
                               ▼
┌──────────────────────────────────────────────────────────────────────┐
│  4. POSTGRESQL 16 (Alpine)                 volume Docker: pgdata     │
└──────────────────────────────────────────────────────────────────────┘
```

Karena seluruh panggilan ke Laravel dilakukan dari **sisi server Next.js**, browser tidak pernah berkomunikasi langsung dengan API sehingga **tidak diperlukan konfigurasi CORS**.

---

## 3. Keputusan Teknis (Engineering Highlights)

### 3.1 Autentikasi Terproteksi & Session Management
- Alur: registrasi (`/api/register`), login (`/api/login`), logout (`/api/logout`), dan validasi sesi (`/api/me`).
- Token disimpan di **cookie `HttpOnly` (`token`)** pada sisi Next.js, sehingga tidak terekspos ke JavaScript klien (mitigasi pencurian token lewat XSS).
- Sesi kedaluwarsa atau token tidak valid ditangani otomatis: pengguna diarahkan ke `/session-expired`, cookie `token` dibersihkan, lalu diarahkan ke `/login` (tanpa *redirect loop*).

### 3.2 Manajemen Publikasi (CRUD + Pagination)
- Seluruh endpoint post dilindungi middleware `auth:sanctum` sehingga hanya dapat diakses oleh pengguna yang sudah login.
- Daftar post berpaginasi di `/posts` dan halaman detail di `/posts/[id]`.
- Buat (`/posts/new`), edit (`/posts/[id]/edit`), dan hapus post bagi pengguna terautentikasi.
- Pagination dijalankan di server (10 data per halaman); parameter `page` yang tidak valid atau melebihi batas ditangani tanpa error.

### 3.3 Ekstraksi Tautan Dinamis ("Info Lebih Lanjut") Tanpa Perubahan Skema
Sistem mengekstrak URL eksternal (`http://` / `https://`) dari konten post menjadi tombol biru **Info Lebih Lanjut** (terbuka di tab baru dengan `rel="noopener noreferrer"`), lalu membersihkan teks URL mentah dari paragraf. Dengan begitu skema tabel `posts` tetap bersih dan kompatibel dengan API standar.

### 3.4 Orkestrasi Docker Siap Pakai (*Zero-Config Runtime*)
Container `laravel` memakai `entrypoint.sh` (berakhir baris `LF`, dijaga oleh `.gitattributes`) untuk:
1. menyuntikkan environment PostgreSQL Docker saat runtime,
2. membuat `APP_KEY` otomatis bila belum ada,
3. menjalankan migrasi database sebelum melayani traffic.

### 3.5 Konsistensi Respons Error API
Semua error pada `/api/*` selalu berupa JSON, walaupun klien tidak mengirim header `Accept: application/json`:

| Status | Kasus |
| :-: | :--- |
| `401` | Belum login / token tidak valid |
| `403` | Mengedit atau menghapus post milik pengguna lain |
| `404` | Data atau endpoint tidak ditemukan |
| `405` | Method tidak diizinkan |
| `422` | Validasi gagal (menyertakan `errors` per field) |

---

## 4. Daftar Endpoint REST API

Base URL: `http://localhost:8000/api`

| Method | Endpoint | Deskripsi | Akses |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/register` | Registrasi pengguna baru, mengembalikan token | Publik |
| `POST` | `/api/login` | Autentikasi pengguna dan penerbitan Sanctum Bearer Token | Publik |
| `POST` | `/api/logout` | Pencabutan token aktif | Bearer |
| `GET` | `/api/me` | Profil pengguna yang sedang login | Bearer |
| `GET` | `/api/posts` | Daftar post berpaginasi (`?page=N`) | Bearer |
| `GET` | `/api/posts/{id}` | Detail satu post | Bearer |
| `POST` | `/api/posts` | Membuat post baru (**201**) | Bearer |
| `PUT` / `PATCH` | `/api/posts/{id}` | Memperbarui post, hanya pemilik (**403** jika bukan) | Bearer |
| `DELETE` | `/api/posts/{id}` | Menghapus post, hanya pemilik (**403** jika bukan) | Bearer |

Contoh format respons sukses:

```json
{ "message": "Registrasi berhasil.", "data": { "user": { "id": 1, "name": "..." }, "token": "1|..." } }
```

Contoh format respons error validasi (422):

```json
{ "message": "The email has already been taken.", "errors": { "email": ["The email has already been taken."] } }
```

---

## 5. Struktur Repositori

```text
garuda-cyber-test/
├── docker-compose.yml          # Orkestrasi layanan postgres, laravel, dan nextjs
├── .gitattributes              # Memaksa line-ending LF pada file shell (.sh) lintas OS
├── .gitignore                  # Pengecualian file sensitif & artefak lokal
├── README.md                   # Dokumentasi utama proyek
├── laravel/                    # Backend REST API (Laravel + Sanctum)
│   ├── app/Http/Controllers/   # AuthController & PostController
│   ├── app/Http/Requests/      # Validasi input autentikasi & post
│   ├── app/Policies/           # PostPolicy (otorisasi edit/hapus)
│   ├── database/migrations/    # Skema tabel users, posts, personal_access_tokens
│   ├── database/seeders/       # Seeder akun demo & 15 data awal
│   ├── routes/api.php          # Definisi endpoint REST API
│   ├── .env.example            # Contoh konfigurasi environment
│   ├── Dockerfile              # Image PHP-CLI + ekstensi pdo_pgsql
│   └── entrypoint.sh           # Otomatisasi env, APP_KEY & migrasi saat startup
└── nextjs/                     # Frontend Web App (Next.js App Router)
    ├── app/                    # Routing (/login, /register, /posts, /posts/new, /posts/[id], dll.)
    ├── components/             # Komponen UI (Navbar, PostForm, PostCard, Pagination, tombol Info Lebih Lanjut)
    ├── lib/                    # API fetch wrapper (server-only), session cookie & parser tautan
    ├── proxy.ts                # Proteksi rute (konvensi Next.js 16)
    ├── .env.example            # Contoh konfigurasi environment
    ├── Dockerfile              # Multi-stage build Next.js standalone
    └── next.config.ts          # Konfigurasi output: 'standalone'
```

---

## 6. Panduan Instalasi & Menjalankan Aplikasi

### 6.1 Menjalankan dengan Docker Compose (Direkomendasikan)

**Prasyarat:** Docker dan Docker Compose terinstal dan aktif.

1. **Clone repositori dan masuk ke direktori root:**
   ```bash
   git clone <url-repositori> garuda-cyber-test
   cd garuda-cyber-test
   ```

2. **Build dan jalankan seluruh layanan di background:**
   ```bash
   docker compose up -d --build
   ```

3. **Jalankan seeder untuk mengisi akun demo dan data awal:**
   ```bash
   docker compose exec laravel php artisan db:seed --force
   ```

4. **Akses aplikasi:**

   | Layanan | URL |
   | :--- | :--- |
   | Frontend Web App | `http://localhost:3000` |
   | Backend REST API | `http://localhost:8000/api` |

5. **Menghentikan layanan:**
   ```bash
   docker compose down        # data database tetap tersimpan di volume
   docker compose down -v     # hapus juga volume (reset database)
   ```

### 6.2 Menjalankan Secara Lokal Tanpa Docker (Opsional)

**Prasyarat:** PHP 8.2+, Composer, Node.js 20+, dan PostgreSQL 16 yang berjalan.

**Backend (`/laravel`):**
```bash
cd laravel
composer install
cp .env.example .env          # Windows PowerShell: Copy-Item .env.example .env
php artisan key:generate
# sesuaikan DB_* di .env, lalu:
php artisan migrate --seed
php artisan serve             # http://127.0.0.1:8000
```

**Frontend (`/nextjs`):**
```bash
cd nextjs
npm install
cp .env.example .env.local    # Windows PowerShell: Copy-Item .env.example .env.local
npm run dev                   # http://localhost:3000
```

---

## 7. Kredensial Akun Demo

| Field | Nilai |
| :--- | :--- |
| **Email** | `demo@example.com` |
| **Password** | `password123` |

Akun ini dibuat otomatis saat menjalankan seeder (langkah 3 pada bagian 6.1) beserta **21 post awal** (15 catatan informasi kampus + 6 kurasi informasi beasiswa & lomba aktif lengkap dengan tautan rujukan) untuk memperlihatkan fitur daftar informasi dan pagination.

> **Catatan Login Pertama Kali:** Jika browser (Google Chrome / Edge) menampilkan popup peringatan *"Change your password"* karena kredensial demo menggunakan password umum (`password123`), cukup klik **OK** untuk menutup popup dan ulangi proses login satu kali lagi. Alternatifnya, juga dapat mendaftarkan akun baru secara mandiri melalui halaman `/register`.

---

## 8. Stack Teknologi

| Kategori | Teknologi |
| :--- | :--- |
| **Backend** | Laravel 11/12, PHP 8.2, Laravel Sanctum (Bearer Token), Form Request Validation, Policy, API Resource, Eloquent ORM |
| **Frontend** | Next.js (App Router, React Server Components, Server Actions), TypeScript, Tailwind CSS v4, **DaisyUI v5**, `output: 'standalone'` |
| **Database** | PostgreSQL 16 (Alpine), seluruh tabel dibuat lewat migration |
| **DevOps** | Docker & Docker Compose (`postgres`, `laravel`, `nextjs`) |
