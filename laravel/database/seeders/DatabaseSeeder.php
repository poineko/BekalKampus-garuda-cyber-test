<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::firstOrCreate(
            ['email' => 'demo@example.com'],
            [
                'name' => 'Mahasiswa Demo',
                'password' => Hash::make('password123'),
            ]
        );

        if ($user->posts()->count() === 0) {
            for ($i = 1; $i <= 15; $i++) {
                $user->posts()->create([
                    'title' => "Informasi Kampus #{$i}",
                    'content' => "Catatan dan informasi seputar kegiatan akademik kampus ke-{$i}.",
                ]);
            }

            $curatedPosts = [
                [
                    'title' => 'Portal Resmi SatuBeasiswa Kemdiktisaintek – Direktori Beasiswa Aktif Des 2026',
                    'content' => "Direktori resmi dari Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemdiktisaintek) yang menghimpun berbagai program beasiswa aktif untuk jenjang D3, D4, S1, S2, hingga S3 di seluruh Indonesia.\n\nProgram yang sedang berjalan di bulan Desember 2026 antara lain:\n- Kartu Indonesia Pintar Kuliah (KIP-K) & skema afirmasi perguruan tinggi\n- Beasiswa 1000 Anak Negeri (pembebasan 100% DPP & SPP 8 semester, tutup 14 Desember 2026)\n- Beasiswa Kaltara Unggul 2026 dan berbagai skema pemda/swasta terverifikasi\n\nKamu bisa memfilter berdasarkan jenjang studi, lokasi kampus, maupun jenis pendanaan (penuh/sebagian).\n\nPortal resmi Kemdiktisaintek:\nhttps://satubeasiswa.kemdiktisaintek.go.id/beasiswa",
                ],
                [
                    'title' => 'Beasiswa Global Undergraduate Exchange Program (Global UGRAD) Amerika Serikat',
                    'content' => "Program pertukaran mahasiswa sarjana (S1/D4) non-gelar selama satu semester di universitas terakreditasi di Amerika Serikat yang dikelola oleh Departemen Luar Negeri AS.\n\nCakupan Pendanaan Penuh:\n- Biaya perkuliahan penuh di kampus tujuan AS\n- Tiket pesawat pulang-pergi internasional & domestik\n- Akomodasi asrama kampus dan paket makan\n- Asuransi kesehatan serta tunjangan buku dan biaya hidup bulanan\n\nJadwal Pendaftaran:\n- Dibuka: 1 Desember 2026\n- Batas Akhir (Deadline): 11 Januari 2027\n\nCek kriteria peserta dan jadwal kalender seleksi:\nhttps://luarkampus.id/beasiswa",
                ],
                [
                    'title' => 'ETH Student Summer Research Fellowship (ETH SSRF) 2027 – Swiss (Deadline 16 Des 2026)',
                    'content' => "ETH Zurich (Swiss Federal Institute of Technology) membuka kesempatan magang riset musim panas selama 2 bulan (Juli–Agustus) bagi mahasiswa aktif S1 maupun S2 di bidang Ilmu Komputer, Informatika, dan bidang terkait.\n\nFasilitas yang Diterima:\n- Tunjangan biaya hidup selama program berlangsung di Zurich, Swiss\n- Penggantian biaya perjalanan (tiket pesawat) dan pengurusan visa\n- Bimbingan langsung di laboratorium riset kelas dunia ETH Zurich\n\nBatas akhir pengunggahan berkas lamaran: 16 Desember 2026.\n\nLihat rincian pendaftaran di kalender beasiswa:\nhttps://luarkampus.id/beasiswa",
                ],
                [
                    'title' => 'Beasiswa ASEAN Undergraduate Scholarship – National University of Singapore (NUS)',
                    'content' => "National University of Singapore (NUS) membuka pendaftaran ASEAN Undergraduate Scholarship (AUS) bagi calon mahasiswa jenjang sarjana (S1) dari negara anggota ASEAN yang memiliki rekam jejak akademik dan kepemimpinan unggul.\n\nCakupan Beasiswa:\n- Pembebasan biaya kuliah (tuition fees) penuh selama masa studi normal\n- Tunjangan biaya hidup tahunan sebesar S$5.800\n- Tunjangan komputer satu kali sebesar S$1.750 saat awal masuk\n- Tunjangan akomodasi tahunan sebesar S$3.000\n\nPeriode Pendaftaran: 16 Desember 2026 – 17 Februari 2027.\n\nInformasi lengkap jadwal dan syarat seleksi:\nhttps://luarkampus.id/beasiswa",
                ],
                [
                    'title' => 'Lomba Karya Tulis Ilmiah Nasional (LKTIN) Mahasiswa 2026 – Peluang Publikasi Jurnal',
                    'content' => "Terbuka bagi mahasiswa aktif D3, D4, dan S1 dari seluruh perguruan tinggi di Indonesia untuk menuangkan gagasan inovatif berbasis riset ilmiah.\n\nBenefit Peserta:\n- Uang pembinaan bagi tim juara terbaik\n- Sertifikat nasional untuk seluruh finalis dan peserta\n- Peluang publikasi karya terpilih pada jurnal ilmiah Open Access\n\nBatas akhir pengumpulan naskah: 28 Desember 2026.\n\nLihat daftar lomba mahasiswa terbaru bulan Desember 2026:\nhttps://www.kabarlomba.com/p/lomba-mahasiswa.html",
                ],
                [
                    'title' => 'Portal Pendaftaran Terintegrasi Beasiswa LPDP – Kementerian Keuangan RI',
                    'content' => "Lembaga Pengelola Dana Pendidikan (LPDP) menyediakan layanan pendaftaran terpadu untuk program magister (S2) dan doktor (S3) dalam maupun luar negeri, termasuk skema STEM Industri Strategis, SHARE, dan program kolaborasi kementerian.\n\nDokumen Utama yang Perlu Disiapkan Sejak Dini:\n- KTP, KK, ijazah, dan transkrip nilai yang telah dilegalisasi\n- Sertifikat kemampuan bahasa asing resmi (TOEFL iBT / IELTS / PTE Academic) yang masih berlaku\n- Esai komitmen kembali ke Indonesia serta proposal penelitian (khusus pendaftar S3)\n\nAkses booklet panduan dan sistem pendaftaran resmi LPDP:\nhttps://beasiswalpdp-terintegrasi.kemenkeu.go.id/",
                ],
            ];

            foreach ($curatedPosts as $index => $item) {
                Post::create([
                    'user_id' => $user->id,
                    'title' => $item['title'],
                    'content' => $item['content'],
                    'created_at' => now()->addSeconds($index + 1),
                    'updated_at' => now()->addSeconds($index + 1),
                ]);
            }
        }
    }
}