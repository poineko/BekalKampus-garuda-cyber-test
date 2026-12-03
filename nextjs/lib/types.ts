// Representasi data pengguna dari endpoint auth
export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

// Representasi data satu postingan beserta relasi penulis dan kepemilikan
export interface Post {
  id: number;
  title: string;
  content: string;
  author: {
    id: number;
    name: string;
  };
  is_owner: boolean;
  created_at: string;
  updated_at: string;
}

// Struktur paginasi standar dari Laravel Resource Collection
export interface Paginated<T> {
  data: T[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    path: string;
    links: {
      url: string | null;
      label: string;
      active: boolean;
      page?: number | null;
    }[];
  };
}

// Hasil pembungkus response API biar dia caller mudah membedakan sukses vs gagal
export type ApiResult<T> =
  | {
      ok: true;
      status: number;
      data: T;
    }
  | {
      ok: false;
      status: number;
      message: string;
      errors?: Record<string, string[]>;
    };