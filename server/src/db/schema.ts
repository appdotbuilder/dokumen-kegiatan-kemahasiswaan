
import { serial, text, pgTable, timestamp, numeric, integer, json, pgEnum } from 'drizzle-orm/pg-core';

// Define enums
export const jenisKegiatanEnum = pgEnum('jenis_kegiatan', ['Luring', 'Daring']);
export const kategoriPrestasiEnum = pgEnum('kategori_prestasi', ['Individu', 'Tim']);
export const jenisLombaEnum = pgEnum('jenis_lomba', ['Akademik', 'Non Akademik']);
export const tingkatEnum = pgEnum('tingkat', ['Wilayah/Provinsi', 'Nasional', 'Internasional']);

// Proposal Kegiatan Table
export const proposalKegiatanTable = pgTable('proposal_kegiatan', {
  id: serial('id').primaryKey(),
  judulProposalKegiatan: text('judul_proposal_kegiatan').notNull(),
  tanggalKegiatan: timestamp('tanggal_kegiatan', { mode: 'date' }).notNull(),
  besaranDanaDiminta: numeric('besaran_dana_diminta', { precision: 15, scale: 2 }).notNull(),
  linkFile: text('link_file').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Laporan Kegiatan Table
export const laporanKegiatanTable = pgTable('laporan_kegiatan', {
  id: serial('id').primaryKey(),
  namaKegiatan: text('nama_kegiatan').notNull(),
  tanggalMulaiKegiatan: timestamp('tanggal_mulai_kegiatan', { mode: 'date' }).notNull(),
  tanggalAkhirKegiatan: timestamp('tanggal_akhir_kegiatan', { mode: 'date' }).notNull(),
  penyelenggara: text('penyelenggara').notNull(),
  jenisKegiatan: jenisKegiatanEnum('jenis_kegiatan').notNull(),
  kategoriKegiatan: json('kategori_kegiatan').$type<string[]>().notNull(),
  kelengkapanLaporan: json('kelengkapan_laporan').$type<string[]>().notNull(),
  linkFile: text('link_file').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Laporan Pertanggungjawaban Table
export const laporanPertanggungjawabanTable = pgTable('laporan_pertanggungjawaban', {
  id: serial('id').primaryKey(),
  judulLPJKegiatan: text('judul_lpj_kegiatan').notNull(),
  tanggalLPJ: timestamp('tanggal_lpj', { mode: 'date' }).notNull(),
  linkFile: text('link_file').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Tanda Terima Dokumen Table
export const tandaTerimaDokumenTable = pgTable('tanda_terima_dokumen', {
  id: serial('id').primaryKey(),
  tanggalTandaTerima: timestamp('tanggal_tanda_terima', { mode: 'date' }).notNull(),
  keterangan: text('keterangan').notNull(),
  linkFile: text('link_file').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Prestasi Mahasiswa Table
export const prestasiMahasiswaTable = pgTable('prestasi_mahasiswa', {
  id: serial('id').primaryKey(),
  nim: text('nim').notNull(),
  namaMahasiswa: text('nama_mahasiswa').notNull(),
  prodi: text('prodi').notNull(),
  kategoriPrestasi: kategoriPrestasiEnum('kategori_prestasi').notNull(),
  jenisLomba: jenisLombaEnum('jenis_lomba').notNull(),
  tanggalMulaiLomba: timestamp('tanggal_mulai_lomba', { mode: 'date' }).notNull(),
  tanggalAkhirLomba: timestamp('tanggal_akhir_lomba', { mode: 'date' }).notNull(),
  prestasi: text('prestasi').notNull(),
  namaLomba: text('nama_lomba').notNull(),
  tingkat: tingkatEnum('tingkat').notNull(),
  penyelenggara: text('penyelenggara').notNull(),
  urlKegiatan: text('url_kegiatan').notNull(),
  linkFilePialaSertifikatMedali: text('link_file_piala_sertifikat_medali').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Laporan Bulanan Table
export const laporanBulananTable = pgTable('laporan_bulanan', {
  id: serial('id').primaryKey(),
  bulan: integer('bulan').notNull(),
  tahun: integer('tahun').notNull(),
  linkFileLaporan: text('link_file_laporan').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Export all tables for relation queries
export const tables = {
  proposalKegiatan: proposalKegiatanTable,
  laporanKegiatan: laporanKegiatanTable,
  laporanPertanggungjawaban: laporanPertanggungjawabanTable,
  tandaTerimaDokumen: tandaTerimaDokumenTable,
  prestasiMahasiswa: prestasiMahasiswaTable,
  laporanBulanan: laporanBulananTable,
};

// TypeScript types for the table schemas
export type ProposalKegiatan = typeof proposalKegiatanTable.$inferSelect;
export type NewProposalKegiatan = typeof proposalKegiatanTable.$inferInsert;

export type LaporanKegiatan = typeof laporanKegiatanTable.$inferSelect;
export type NewLaporanKegiatan = typeof laporanKegiatanTable.$inferInsert;

export type LaporanPertanggungjawaban = typeof laporanPertanggungjawabanTable.$inferSelect;
export type NewLaporanPertanggungjawaban = typeof laporanPertanggungjawabanTable.$inferInsert;

export type TandaTerimaDokumen = typeof tandaTerimaDokumenTable.$inferSelect;
export type NewTandaTerimaDokumen = typeof tandaTerimaDokumenTable.$inferInsert;

export type PrestasiMahasiswa = typeof prestasiMahasiswaTable.$inferSelect;
export type NewPrestasiMahasiswa = typeof prestasiMahasiswaTable.$inferInsert;

export type LaporanBulanan = typeof laporanBulananTable.$inferSelect;
export type NewLaporanBulanan = typeof laporanBulananTable.$inferInsert;
