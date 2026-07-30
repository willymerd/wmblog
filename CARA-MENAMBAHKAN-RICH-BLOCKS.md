# Cara Menambahkan Rich Content Blocks di Sanity Studio

## Langkah-langkah:

### 1. Buka Sanity Studio
- Buka browser dan pergi ke: `http://localhost:3333/`
- Login jika diminta

### 2. Pilih Blog Post
- Klik **"Blog Posts"** di sidebar kiri
- Klik post yang ingin diedit (misalnya "Hello World")

### 3. Tambahkan Rich Block

#### Cara 1: Menggunakan Tombol Plus (+)
1. Scroll ke bagian **"Content"**
2. Klik di akhir text yang sudah ada
3. Tekan **Enter** untuk membuat baris baru
4. Klik tombol **"+"** (plus) yang muncul
5. Pilih block yang diinginkan dari menu dropdown

#### Cara 2: Menggunakan Slash Command (/)
1. Scroll ke bagian **"Content"**
2. Klik di akhir text yang sudah ada
3. Tekan **Enter** untuk membuat baris baru
4. Ketik **"/"** (slash)
5. Ketik nama block, misalnya:
   - `/column` untuk Column Layout
   - `/callout` untuk Callout
   - `/code` untuk Code Block
   - `/chart` untuk Chart Block
   - `/audio` untuk Audio Block
   - `/tabs` untuk Tabs
   - `/accordion` untuk Accordion
   - `/gallery` untuk Image Gallery
   - `/quote` untuk Quote
   - `/comparison` untuk Comparison
   - `/timeline` untuk Timeline

### 4. Konfigurasi Block

#### Column Layout
- Pilih jumlah kolom (2, 3, atau 4)
- Klik di setiap kolom untuk menambahkan content
- Anda bisa menambahkan text, gambar, atau block lain di setiap kolom

#### Callout
- Pilih style (info, warning, success, error)
- Pilih icon (optional)
- Tulis content di dalam callout

#### Code Block
- Pilih bahasa pemrograman (JavaScript, Python, dll)
- Paste atau ketik kode Anda
- Tambahkan filename (optional)
- Enable/disable line numbers dan copy button

#### Chart Block
- Pilih tipe chart (bar, line, pie)
- Masukkan labels dan data
- Konfigurasi warna dan options

#### Audio Block
- Pilih media type (Spotify atau YouTube)
- Masukkan embed URL
- Tambahkan title dan artist (optional)

#### Tabs Block
- Tambahkan tab dengan klik "Add item"
- Setiap tab memiliki label dan content
- Isi content di setiap tab

#### Accordion Block
- Tambahkan item dengan klik "Add item"
- Setiap item memiliki question dan answer
- Cocok untuk FAQ

#### Image Gallery
- Upload multiple images
- Pilih layout (grid, masonry, carousel)
- Tambahkan caption untuk setiap gambar

#### Quote Block
- Tulis quote text
- Tambahkan author name dan role
- Upload author avatar (optional)
- Pilih style

#### Comparison Block
- Upload before image
- Upload after image
- Tambahkan description untuk before dan after

#### Timeline Block
- Tambahkan steps dengan klik "Add item"
- Setiap step memiliki title, description, date, dan icon

### 5. PENTING: Save/Publish

**INI LANGKAH PALING PENTING!**

1. Setelah menambahkan atau mengedit content, klik tombol **"Publish"** di pojok kanan atas
2. Tunggu sampai muncul notifikasi "Published" atau "Document published"
3. Jika tombol menunjukkan "Save", klik itu dulu, lalu klik "Publish"

**Catatan**: Jika Anda tidak meng-klik "Publish", perubahan Anda tidak akan muncul di website!

### 6. Lihat Hasil di Website

1. Buka website Anda di browser: `http://localhost:4321/post/hello`
2. Refresh halaman (Ctrl+F5 atau Cmd+Shift+R)
3. Rich blocks yang Anda tambahkan seharusnya sudah muncul!

## Troubleshooting

### Rich Block Tidak Muncul?

1. **Pastikan sudah di-publish**
   - Cek di Sanity Studio, apakah ada indikator "unpublished changes"?
   - Klik "Publish" untuk mempublish perubahan

2. **Refresh browser**
   - Tekan Ctrl+F5 (Windows) atau Cmd+Shift+R (Mac)
   - Atau buka Incognito/Private window

3. **Cek console browser**
   - Tekan F12 untuk membuka Developer Tools
   - Lihat tab "Console" untuk error messages

4. **Restart dev server**
   ```bash
   # Stop server (Ctrl+C)
   # Start again
   npm run dev
   ```

### Block Tidak Muncul di Menu?

1. **Restart Sanity Studio**
   ```bash
   # Stop Sanity Studio (Ctrl+C)
   # Start again
   npm run studio
   ```

2. **Clear browser cache**
   - Buka Sanity Studio di Incognito/Private window
   - Atau clear cache browser Anda

## Tips

1. **Kombinasi Blocks**: Anda bisa mengkombinasikan berbagai blocks dalam satu post
2. **Nested Content**: Beberapa blocks (seperti Column Layout) bisa berisi blocks lain
3. **Preview**: Gunakan preview di Sanity Studio untuk melihat hasil sebelum publish
4. **Draft**: Anda bisa save sebagai draft dulu sebelum publish

## Contoh Struktur Post yang Bagus

```
1. Paragraf pembuka (text biasa)
2. Callout (info) - untuk highlight poin penting
3. Column Layout (2 kolom) - untuk membandingkan dua hal
4. Code Block - untuk menampilkan kode
5. Image Gallery - untuk menampilkan screenshots
6. Accordion - untuk FAQ
7. Paragraf penutup (text biasa)
```

## Bantuan Lebih Lanjut

Jika masih ada masalah, cek:
1. Console log di browser (F12)
2. Terminal tempat dev server berjalan
3. Sanity Studio console log

Atau hubungi developer untuk bantuan lebih lanjut.
