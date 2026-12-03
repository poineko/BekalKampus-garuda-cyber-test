'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { register } from '@/app/actions/auth';

export default function RegisterForm() {
  const [state, action, pending] = useActionState(register, undefined);

  return (
    <div className="card bg-base-100 w-full max-w-sm shadow-xl">
      <div className="card-body">
        <h1 className="card-title text-2xl justify-center mb-2">Daftar Akun</h1>

        {/* Tampilkan alert umum hanya jika tidak ada detail errors per field */}
        {state?.message && !state.errors && (
          <div role="alert" className="alert alert-error text-sm">
            <span>{state.message}</span>
          </div>
        )}

        <form action={action} className="space-y-3">
          {/* Field Nama */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Nama</legend>
            <input
              type="text"
              name="name"
              placeholder="Nama lengkap"
              className="input w-full"
              defaultValue={state?.values?.name}
              autoComplete="name"
              required
            />
            {state?.errors?.name?.[0] && (
              <p className="label text-error text-xs">{state.errors.name[0]}</p>
            )}
          </fieldset>

          {/* Field Email */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>
            <input
              type="email"
              name="email"
              placeholder="nama@contoh.com"
              className="input w-full"
              defaultValue={state?.values?.email}
              autoComplete="email"
              required
            />
            {state?.errors?.email?.[0] && (
              <p className="label text-error text-xs">{state.errors.email[0]}</p>
            )}
          </fieldset>

          {/* Field Password */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input
              type="password"
              name="password"
              placeholder="Minimal 8 karakter"
              className="input w-full"
              autoComplete="new-password"
              minLength={8}
              required
            />
            {state?.errors?.password?.[0] && (
              <p className="label text-error text-xs">{state.errors.password[0]}</p>
            )}
          </fieldset>

          {/* Tombol Submit */}
          <button
            type="submit"
            disabled={pending}
            className="btn btn-primary w-full mt-2"
          >
            {pending && <span className="loading loading-spinner loading-sm" />}
            {pending ? 'Mendaftar...' : 'Daftar'}
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Sudah punya akun?{' '}
          <Link href="/login" className="link link-primary">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}