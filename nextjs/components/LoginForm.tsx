'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { login } from '@/app/actions/auth';

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <div className="card bg-base-100 w-full max-w-sm shadow-xl">
      <div className="card-body">
        <h1 className="card-title text-2xl justify-center mb-2">Masuk</h1>

        {/* Tampilkan alert umum hanya jika tidak ada detail errors per field */}
        {state?.message && !state.errors && (
          <div role="alert" className="alert alert-error text-sm">
            <span>{state.message}</span>
          </div>
        )}

        <form action={action} className="space-y-3">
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
              placeholder="••••••••"
              className="input w-full"
              autoComplete="current-password"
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
            {pending ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Belum punya akun?{' '}
          <Link href="/register" className="link link-primary">
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
}