
import { z } from 'zod';

// Enums for various fields
export const jenisKegiatanEnum = z.enum(['Luring', 'Daring']);
export const kategoriPrestasiEnum = z.enum(['Individu', 'Tim']);
export const jenisLombaEnum = z.enum(['Akademik', 'Non Akademik']);
export const tingkatEnum = z.enum(['Wilayah/Provinsi', 'Nasional', 'Internasional']);

// Available category options for activities
export const kategoriKegiatanOptions = [
  'Organisasi Mahasiswa',
  'Soft Skill',
  'Minat Bakat Olahraga',
  'Penalaran Keilmuan',
  'PKM',
  'Kewirausahaan Mahasiswa',
  'Prestasi dan Kompetisi Eksternal',
  'Kerohanian dan Karakter',
  'Kegiatan Sosialisasi',
  'Kegiatan Expo dan Promosi Kampus',
  'Kegiatan Khusus dan Seremonial'
] as const;

// Available report completeness options
export const kelengkapanLaporanOptions = [
  'Surat Undangan/Flyer',
  'Surat Tugas',
  'Dokumentasi',
  'Materi/bahan'
] as const;

// Proposal Kegiatan Schema
export const proposalKegiatanSchema = z.object({
  id: z.number(),
  judulProposalKegiatan: z.string(),
  tanggalKegiatan: z.coerce.date(),
  besaranDanaDiminta: z.number(),
  linkFile: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});

export type ProposalKegiatan = z.infer<typeof proposalKegiatanSchema>;

export const createProposalKegiatanInputSchema = z.object({
  judulProposalKegiatan: z.string().min(1, 'Judul proposal kegiatan wajib diisi'),
  tanggalKegiatan: z.coerce.date(),
  besaranDanaDiminta: z.number().positive('Besaran dana harus positif'),
  linkFile: z.string().url('Link file harus berupa URL yang valid')
});

export type CreateProposalKegiatanInput = z.infer<typeof createProposalKegiatanInputSchema>;

export const updateProposalKegiatanInputSchema = z.object({
  id: z.number(),
  judulProposalKegiatan: z.string().min(1).optional(),
  tanggalKegiatan: z.coerce.date().optional(),
  besaranDanaDiminta: z.number().positive().optional(),
  linkFile: z.string().url().optional()
});

export type UpdateProposalKegiatanInput = z.infer<typeof updateProposalKegiatanInputSchema>;

// Laporan Kegiatan Schema
export const laporanKegiatanSchema = z.object({
  id: z.number(),
  namaKegiatan: z.string(),
  tanggalMulaiKegiatan: z.coerce.date(),
  tanggalAkhirKegiatan: z.coerce.date(),
  penyelenggara: z.string(),
  jenisKegiatan: jenisKegiatanEnum,
  kategoriKegiatan: z.array(z.string()),
  kelengkapanLaporan: z.array(z.string()),
  linkFile: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});

export type LaporanKegiatan = z.infer<typeof laporanKegiatanSchema>;

export const createLaporanKegiatanInputSchema = z.object({
  namaKegiatan: z.string().min(1, 'Nama kegiatan wajib diisi'),
  tanggalMulaiKegiatan: z.coerce.date(),
  tanggalAkhirKegiatan: z.coerce.date(),
  penyelenggara: z.string().min(1, 'Penyelenggara wajib diisi'),
  jenisKegiatan: jenisKegiatanEnum,
  kategoriKegiatan: z.array(z.enum(kategoriKegiatanOptions)).min(1, 'Minimal pilih satu kategori kegiatan'),
  kelengkapanLaporan: z.array(z.enum(kelengkapanLaporanOptions)).min(1, 'Minimal pilih satu kelengkapan laporan'),
  linkFile: z.string().url('Link file harus berupa URL yang valid')
});

export type CreateLaporanKegiatanInput = z.infer<typeof createLaporanKegiatanInputSchema>;

export const updateLaporanKegiatanInputSchema = z.object({
  id: z.number(),
  namaKegiatan: z.string().min(1).optional(),
  tanggalMulaiKegiatan: z.coerce.date().optional(),
  tanggalAkhirKegiatan: z.coerce.date().optional(),
  penyelenggara: z.string().min(1).optional(),
  jenisKegiatan: jenisKegiatanEnum.optional(),
  kategoriKegiatan: z.array(z.enum(kategoriKegiatanOptions)).min(1).optional(),
  kelengkapanLaporan: z.array(z.enum(kelengkapanLaporanOptions)).min(1).optional(),
  linkFile: z.string().url().optional()
});

export type UpdateLaporanKegiatanInput = z.infer<typeof updateLaporanKegiatanInputSchema>;

// Laporan Pertanggungjawaban Schema
export const laporanPertanggungjawabanSchema = z.object({
  id: z.number(),
  judulLPJKegiatan: z.string(),
  tanggalLPJ: z.coerce.date(),
  linkFile: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});

export type LaporanPertanggungjawaban = z.infer<typeof laporanPertanggungjawabanSchema>;

export const createLaporanPertanggungjawabanInputSchema = z.object({
  judulLPJKegiatan: z.string().min(1, 'Judul LPJ kegiatan wajib diisi'),
  tanggalLPJ: z.coerce.date(),
  linkFile: z.string().url('Link file harus berupa URL yang valid')
});

export type CreateLaporanPertanggungjawabanInput = z.infer<typeof createLaporanPertanggungjawabanInputSchema>;

export const updateLaporanPertanggungjawabanInputSchema = z.object({
  id: z.number(),
  judulLPJKegiatan: z.string().min(1).optional(),
  tanggalLPJ: z.coerce.date().optional(),
  linkFile: z.string().url().optional()
});

export type UpdateLaporanPertanggungjawabanInput = z.infer<typeof updateLaporanPertanggungjawabanInputSchema>;

// Tanda Terima Dokumen Schema
export const tandaTerimaDokumenSchema = z.object({
  id: z.number(),
  tanggalTandaTerima: z.coerce.date(),
  keterangan: z.string(),
  linkFile: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});

export type TandaTerimaDokumen = z.infer<typeof tandaTerimaDokumenSchema>;

export const createTandaTerimaDokumenInputSchema = z.object({
  tanggalTandaTerima: z.coerce.date(),
  keterangan: z.string().min(1, 'Keterangan wajib diisi'),
  linkFile: z.string().url('Link file harus berupa URL yang valid')
});

export type CreateTandaTerimaDokumenInput = z.infer<typeof createTandaTerimaDokumenInputSchema>;

export const updateTandaTerimaDokumenInputSchema = z.object({
  id: z.number(),
  tanggalTandaTerima: z.coerce.date().optional(),
  keterangan: z.string().min(1).optional(),
  linkFile: z.string().url().optional()
});

export type UpdateTandaTerimaDokumenInput = z.infer<typeof updateTandaTerimaDokumenInputSchema>;

// Prestasi Mahasiswa Schema
export const prestasiMahasiswaSchema = z.object({
  id: z.number(),
  nim: z.string(),
  namaMahasiswa: z.string(),
  prodi: z.string(),
  kategoriPrestasi: kategoriPrestasiEnum,
  jenisLomba: jenisLombaEnum,
  tanggalMulaiLomba: z.coerce.date(),
  tanggalAkhirLomba: z.coerce.date(),
  prestasi: z.string(),
  namaLomba: z.string(),
  tingkat: tingkatEnum,
  penyelenggara: z.string(),
  urlKegiatan: z.string(),
  linkFilePialaSertifikatMedali: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});

export type PrestasiMahasiswa = z.infer<typeof prestasiMahasiswaSchema>;

export const createPrestasiMahasiswaInputSchema = z.object({
  nim: z.string().min(1, 'NIM wajib diisi'),
  namaMahasiswa: z.string().min(1, 'Nama mahasiswa wajib diisi'),
  prodi: z.string().min(1, 'Program studi wajib diisi'),
  kategoriPrestasi: kategoriPrestasiEnum,
  jenisLomba: jenisLombaEnum,
  tanggalMulaiLomba: z.coerce.date(),
  tanggalAkhirLomba: z.coerce.date(),
  prestasi: z.string().min(1, 'Prestasi yang diraih wajib diisi'),
  namaLomba: z.string().min(1, 'Nama lomba wajib diisi'),
  tingkat: tingkatEnum,
  penyelenggara: z.string().min(1, 'Penyelenggara wajib diisi'),
  urlKegiatan: z.string().url('URL kegiatan harus berupa URL yang valid'),
  linkFilePialaSertifikatMedali: z.string().url('Link file harus berupa URL yang valid')
});

export type CreatePrestasiMahasiswaInput = z.infer<typeof createPrestasiMahasiswaInputSchema>;

export const updatePrestasiMahasiswaInputSchema = z.object({
  id: z.number(),
  nim: z.string().min(1).optional(),
  namaMahasiswa: z.string().min(1).optional(),
  prodi: z.string().min(1).optional(),
  kategoriPrestasi: kategoriPrestasiEnum.optional(),
  jenisLomba: jenisLombaEnum.optional(),
  tanggalMulaiLomba: z.coerce.date().optional(),
  tanggalAkhirLomba: z.coerce.date().optional(),
  prestasi: z.string().min(1).optional(),
  namaLomba: z.string().min(1).optional(),
  tingkat: tingkatEnum.optional(),
  penyelenggara: z.string().min(1).optional(),
  urlKegiatan: z.string().url().optional(),
  linkFilePialaSertifikatMedali: z.string().url().optional()
});

export type UpdatePrestasiMahasiswaInput = z.infer<typeof updatePrestasiMahasiswaInputSchema>;

// Laporan Bulanan Schema
export const laporanBulananSchema = z.object({
  id: z.number(),
  bulan: z.number().int().min(1).max(12),
  tahun: z.number().int().min(2000).max(3000),
  linkFileLaporan: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});

export type LaporanBulanan = z.infer<typeof laporanBulananSchema>;

export const createLaporanBulananInputSchema = z.object({
  bulan: z.number().int().min(1, 'Bulan harus antara 1-12').max(12, 'Bulan harus antara 1-12'),
  tahun: z.number().int().min(2000, 'Tahun minimal 2000').max(3000, 'Tahun maksimal 3000'),
  linkFileLaporan: z.string().url('Link file laporan harus berupa URL yang valid')
});

export type CreateLaporanBulananInput = z.infer<typeof createLaporanBulananInputSchema>;

export const updateLaporanBulananInputSchema = z.object({
  id: z.number(),
  bulan: z.number().int().min(1).max(12).optional(),
  tahun: z.number().int().min(2000).max(3000).optional(),
  linkFileLaporan: z.string().url().optional()
});

export type UpdateLaporanBulananInput = z.infer<typeof updateLaporanBulananInputSchema>;

// Delete input schemas
export const deleteInputSchema = z.object({
  id: z.number()
});

export type DeleteInput = z.infer<typeof deleteInputSchema>;

// Search/Filter schemas
export const searchProposalKegiatanInputSchema = z.object({
  judulProposalKegiatan: z.string().optional(),
  tanggalKegiatan: z.coerce.date().optional(),
  besaranDanaDiminta: z.number().optional()
});

export type SearchProposalKegiatanInput = z.infer<typeof searchProposalKegiatanInputSchema>;

export const searchLaporanKegiatanInputSchema = z.object({
  namaKegiatan: z.string().optional(),
  penyelenggara: z.string().optional(),
  jenisKegiatan: jenisKegiatanEnum.optional(),
  tanggalMulai: z.coerce.date().optional(),
  tanggalAkhir: z.coerce.date().optional()
});

export type SearchLaporanKegiatanInput = z.infer<typeof searchLaporanKegiatanInputSchema>;

export const searchPrestasiMahasiswaInputSchema = z.object({
  nim: z.string().optional(),
  namaMahasiswa: z.string().optional(),
  prodi: z.string().optional(),
  tingkat: tingkatEnum.optional(),
  jenisLomba: jenisLombaEnum.optional()
});

export type SearchPrestasiMahasiswaInput = z.infer<typeof searchPrestasiMahasiswaInputSchema>;
