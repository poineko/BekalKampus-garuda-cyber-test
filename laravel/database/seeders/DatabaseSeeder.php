<?php

namespace Database\Seeders;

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
        }
    }
}