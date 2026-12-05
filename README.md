# MAJID STORE — Premium Digital Store

Starter project toko digital dengan Next.js, Supabase, dan rancangan integrasi Midtrans.

## Yang sudah tersedia
- Landing page responsif dengan identitas navy/blue premium.
- Katalog produk aktif dari Supabase.
- Tombol tanya/beli via WhatsApp.
- Login admin menggunakan Supabase Auth.
- Dashboard untuk tambah dan hapus produk, mengelola harga/stok/kategori/deskripsi.
- SQL schema dan contoh environment variables.

## Persiapan
1. Install Node.js versi LTS di komputer.
2. Extract ZIP, buka folder `majid-store`, lalu jalankan:
   ```bash
   npm install
   cp .env.example .env.local
   npm run dev
   ```
3. Buat project di https://supabase.com.
4. Di Supabase > SQL Editor, jalankan isi `supabase/schema.sql`.
5. Salin Project URL dan anon/public key ke `.env.local`.
6. Di Supabase > Authentication > Users, buat user admin.
7. Isi `NEXT_PUBLIC_WHATSAPP_NUMBER` dengan nomor WhatsApp format internasional tanpa `+`, contoh `62812...`.
8. Buka http://localhost:3000.

## Catatan penting sebelum dipublikasikan
- Starter ini belum memproses pembayaran otomatis. Midtrans dipilih sebagai provider, tetapi checkout server-side, webhook/notifikasi, validasi nominal, penguncian stok, dan halaman status pembayaran harus dibangun dan diuji sebelum menerima uang sungguhan.
- Jangan pernah menaruh `MIDTRANS_SERVER_KEY` atau `SUPABASE_SERVICE_ROLE_KEY` di variabel `NEXT_PUBLIC_*` atau kode browser.
- Batasi admin dengan allowlist user ID/email dan kebijakan RLS yang ketat. Kebijakan SQL awal adalah fondasi demo, bukan konfigurasi produksi yang sudah diaudit.
- Tambahkan upload gambar ke Supabase Storage, edit produk, audit log, backup, rate limiting, dan proteksi spam sebelum live.
- Gunakan domain dan HTTPS saat deploy. Tambahkan URL produksi ke konfigurasi Supabase Auth.
- Jangan menjanjikan pengiriman otomatis akun digital sebelum alur pembayaran dan pengiriman diuji end-to-end.

## Integrasi pembayaran otomatis — langkah berikutnya
Buat akun merchant Midtrans, aktifkan Snap, lalu simpan Server Key hanya di server environment. Implementasikan:
1. API route server untuk membuat transaksi dari data produk yang dibaca ulang dari database (jangan percaya harga dari browser).
2. Simpan order berstatus `pending` dan snapshot item/nominal.
3. Webhook Midtrans yang memverifikasi signature dan status transaksi.
4. Update order menjadi `paid` hanya setelah notifikasi valid; cegah pemrosesan ganda.
5. Kurangi stok secara atomik setelah pembayaran sukses.
6. Halaman status pembayaran dan tombol WhatsApp untuk bantuan pelanggan.

Dokumentasi: https://docs.midtrans.com/ dan https://supabase.com/docs.
