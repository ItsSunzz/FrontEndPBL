export type ViewType = 'dashboard' | 'input-data' | 'lihat-data' | 'verifikasi-data' | 'manajemen-user' | 'history' | 'kelola-data' | 'profil' | 'pengaturan' | 'user-management';


// Tipe sesi pengguna yang sedang login
export interface UserSession {
  isLoggedIn: boolean;
  nama: string;
  role: string;
  avatar: string;
  email?: string;
  kecamatan?: string;
}

export interface UserAccount {
  id: string;
  nama: string;
  email: string;
  role: 'Super Admin' | 'Admin Kabupaten' | 'Admin Kecamatan' | 'Operator/Viewer';
  wilayah: string;
  status: 'Aktif' | 'Nonaktif';
  terakhirLogin: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  aksi: string;
  waktu: string;
  tipe: 'success' | 'warning' | 'info' | 'error';
}

// Tipe data formulir pendaftaran penerima bantuan
export interface FormData {
  // Identitas Diri
  namaLengkap: string;
  nik: string;
  noKK: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: string;
  kategoriPenerima: string;
  rt: string;
  rw: string;
  kecamatan: string;
  desaKelurahan: string;
  kodePos: string;

  // Rekening
  namaPemilikRekening: string;
  noRekening: string;
  bank: string;

  // Dokumen Upload
  masaJabatanMulai: string;
  masaJabatanSelesai: string;
  dokumenUploaded: {
    ktp: string | null;
    kk: string | null;
    suratPutusan: string | null;
    suratKeterangan: string | null;
    suratPimpinanPondok: string | null;
    suratGuruMengaji: string | null;
  };
}

// Tipe data penerima bantuan yang sudah terdaftar
export interface Recipient {
  nama: string;
  nik: string;
  kategori: string;
  kecamatan: string;
  bank: string;
  status: 'Terverifikasi' | 'Pending' | 'Ditolak';
  desaKelurahan: string;
  tahun: string;
  noKK?: string;
  masaJabatanMulai?: string;
  masaJabatanSelesai?: string;
  tanggalInput?: string; // format: "2026-04-15" atau "15/04/2026"

  // Detailed fields mapped from FormData
  tempatLahir?: string;
  tanggalLahir?: string;
  jenisKelamin?: string;
  rt?: string;
  rw?: string;
  kodePos?: string;
  namaPemilikRekening?: string;
  noRekening?: string;
  dokumenUploaded?: {
    ktp: string | null;
    kk: string | null;
    suratPutusan: string | null;
    suratKeterangan: string | null;
    suratPimpinanPondok: string | null;
    suratGuruMengaji: string | null;
  };
}