# 🚀 Setup Sanity CMS - Panduan Lengkap

## Prerequisites
- Node.js 18+ terinstall
- npm atau yarn
- Akun Sanity.io (gratis di https://sanity.io)

## Step 1: Install Sanity CLI & Login

```bash
# Install Sanity CLI globally
npm install -g @sanity/cli

# Login ke Sanity (akan membuka browser)
sanity login
```

## Step 2: Buat Sanity Project

```bash
# Masuk ke folder studio
cd studio

# Initialize Sanity project
sanity init

# Pilih opsi berikut:
# ✅ Create new project
# ✅ Use the default dataset configuration? Yes
# ✅ Project output path: . (current directory)
# ✅ Select project template: Clean project with no predefined schemas
```

## Step 3: Update Environment Variables

Setelah project dibuat, Anda akan mendapat **Project ID**. Update file `.env`:

```bash
# Copy dari .env.example
cp .env.example .env

# Edit .env dan update:
PUBLIC_SANITY_PROJECT_ID=your_actual_project_id_here
PUBLIC_SANITY_DATASET=production
```

## Step 4: Deploy Sanity Studio

```bash
# Masih di folder studio
sanity deploy

# Pilih hostname untuk studio (contoh: my-blog-cms)
# Studio akan tersedia di: https://my-blog-cms.sanity.studio
```

## Step 5: Start Development

```bash
# Kembali ke root folder
cd ..

# Start Astro dev server
npm run dev

# Di terminal lain, start Sanity Studio
npm run studio

# Atau start keduanya sekaligus
npm run dev:all
```

## Step 6: Akses Studio & Buat Content

1. **Buka Sanity Studio**: http://localhost:3333 atau https://your-hostname.sanity.studio
2. **Login** dengan akun Sanity Anda
3. **Buat Blog Post pertama**:
   - Klik "Blog Posts" → "Create"
   - Isi title, slug, excerpt
   - Tambahkan rich content blocks
   - Publish

## Step 7: Lihat Hasil di Website

1. **Buka website**: http://localhost:4321
2. **Cek blog page**: http://localhost:4321/blog
3. **Post akan muncul** setelah di-publish di Sanity

## 🎯 Quick Start Commands

```bash
# Setup lengkap (run sekali)
npm install
cd studio && sanity init && sanity deploy && cd ..
cp .env.example .env
# Edit .env dengan project ID Anda

# Development (daily use)
npm run dev:all

# Build & Preview
npm run build
npm run preview
```

## 🔧 Troubleshooting

### Error: "Dataset not found"
- Pastikan `PUBLIC_SANITY_PROJECT_ID` di `.env` benar
- Cek di https://sanity.io/manage untuk project ID yang tepat

### Studio tidak bisa diakses
- Pastikan `npm run studio` berjalan
- Cek port 3333 tidak digunakan aplikasi lain

### Content tidak muncul di website
- Pastikan content sudah di-**publish** di Studio (bukan draft)
- Restart dev server setelah update environment variables

## 📚 Next Steps

1. **Customize Schemas**: Edit files di `src/lib/sanity/schemas/`
2. **Add Authors**: Buat author profiles di Studio
3. **Create Categories**: Organize posts dengan categories
4. **Landing Pages**: Buat landing pages dengan sections
5. **Deploy**: Deploy ke Cloudflare Pages atau Vercel

## 🎨 Content Management Tips

### Blog Posts
- Gunakan **rich blocks** untuk content yang engaging
- Set **featured image** untuk social sharing
- Tambahkan **excerpt** untuk SEO
- Gunakan **categories** untuk organization

### Landing Pages
- Kombinasikan **sections** untuk layout yang menarik
- **Hero Section** untuk header yang powerful
- **Features Section** untuk highlight benefits
- **CTA Section** untuk conversion

### SEO Best Practices
- Isi **meta title** dan **description**
- Gunakan **alt text** untuk images
- Set **canonical URL** jika perlu
- Optimize **slug** untuk readability

Selamat! Blog CMS Anda sudah siap digunakan! 🎉