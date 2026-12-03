'use client';

import { useRef } from 'react';
import { useFormStatus } from 'react-dom';

function ConfirmButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="btn btn-error" disabled={pending}>
      {pending && <span className="loading loading-spinner loading-sm" />}
      Ya, hapus
    </button>
  );
}

export default function DeleteButton({
  action,
}: {
  action: () => Promise<void>;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="btn btn-error btn-outline btn-sm"
        onClick={() => ref.current?.showModal()}
      >
        Hapus
      </button>

      <dialog ref={ref} className="modal">
        <div className="modal-box">
          <h3 className="text-lg font-bold">Hapus post ini?</h3>
          <p className="py-2 text-sm opacity-80">
            Tindakan ini tidak dapat dibatalkan.
          </p>

          <div className="modal-action">
            <button
              type="button"
              className="btn"
              onClick={() => ref.current?.close()}
            >
              Batal
            </button>
            <form action={action}>
              <ConfirmButton />
            </form>
          </div>
        </div>

        {/* Klik di luar kotak modal bakal otomatis nutup dialog */}
        <form method="dialog" className="modal-backdrop">
          <button>tutup</button>
        </form>
      </dialog>
    </>
  );
}