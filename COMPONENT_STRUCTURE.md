# Struktur Komponen KPPortfolio

File `KPPortfolio.jsx` yang panjang telah dibagi menjadi beberapa komponen yang lebih kecil dan terorganisir untuk memudahkan maintenance dan pengembangan.

## Struktur Folder

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.jsx          # Form login
│   │   ├── RegisterForm.jsx        # Form registrasi
│   │   └── AuthPage.jsx           # Halaman auth (gabungan login/register)
│   ├── layout/
│   │   ├── Header.jsx             # Header aplikasi
│   │   └── Navigation.jsx         # Navigasi tab
│   ├── dashboard/
│   │   └── DashboardTab.jsx       # Konten dashboard
│   ├── entries/
│   │   └── EntriesTab.jsx         # Daftar jurnal kegiatan
│   ├── statistics/
│   │   └── StatisticsTab.jsx      # Halaman statistik
│   ├── modal/
│   │   └── EntryModal.jsx         # Modal form tambah/edit kegiatan
│   ├── KPPortfolio.jsx            # File lama (original)
│   └── KPPortfolioNew.jsx         # File baru (menggunakan komponen terpisah)
```

## Cara Menggunakan

### 1. Menggunakan Komponen Terpisah (Recommended)
```jsx
// App.jsx
import KPPortfolioWebsite from './components/KPPortfolioNew'

function App() {
  return <KPPortfolioWebsite />
}
```

### 2. Menggunakan File Original
```jsx
// App.jsx
import KPPortfolioWebsite from './components/KPPortfolio'

function App() {
  return <KPPortfolioWebsite />
}
```

## Deskripsi Komponen

### Auth Components (`/auth`)
- **LoginForm.jsx**: Form login dengan validasi
- **RegisterForm.jsx**: Form registrasi dengan validasi password
- **AuthPage.jsx**: Container untuk login/register dengan toggle

### Layout Components (`/layout`)
- **Header.jsx**: Header dengan info user dan tombol logout
- **Navigation.jsx**: Navigasi tab (Dashboard, Jurnal, Statistik)

### Dashboard Components (`/dashboard`)
- **DashboardTab.jsx**: Konten dashboard lengkap dengan:
  - Info banner
  - Stats cards
  - Statistics (Category stats & Progress overview)
  - Recent activities (info only)
  - Tomorrow's plans (with CRUD functionality)

### Entries Components (`/entries`)
- **EntriesTab.jsx**: Daftar jurnal kegiatan dengan:
  - Tombol tambah kegiatan
  - List kegiatan dengan edit/delete
  - File attachments



### Modal Components (`/modal`)
- **EntryModal.jsx**: Modal form untuk tambah/edit kegiatan

## Keuntungan Struktur Baru

1. **Maintainability**: Setiap komponen memiliki tanggung jawab spesifik
2. **Reusability**: Komponen dapat digunakan kembali di tempat lain
3. **Readability**: Kode lebih mudah dibaca dan dipahami
4. **Testing**: Lebih mudah untuk unit testing
5. **Collaboration**: Tim dapat bekerja pada komponen yang berbeda

## Props yang Diteruskan

### AuthPage
```jsx
<AuthPage 
  showRegister={showRegister}
  setShowRegister={setShowRegister}
  loginForm={loginForm}
  registerForm={registerForm}
  handleLoginChange={handleLoginChange}
  handleRegisterChange={handleRegisterChange}
  handleLogin={handleLogin}
  handleRegister={handleRegister}
  showPassword={showPassword}
  setShowPassword={setShowPassword}
  showConfirmPassword={showConfirmPassword}
  setShowConfirmPassword={setShowConfirmPassword}
/>
```

### DashboardTab
```jsx
<DashboardTab 
  entries={entries}
  setActiveTab={setActiveTab}
  handleEdit={handleEdit}
  getDaysFromToday={getDaysFromToday}
  getCategoryIcon={getCategoryIcon}
  getCategoryColor={getCategoryColor}
/>
```

### EntriesTab
```jsx
<EntriesTab 
  entries={entries}
  setIsModalOpen={setIsModalOpen}
  handleEdit={handleEdit}
  handleDelete={handleDelete}
/>
```



### EntryModal
```jsx
<EntryModal 
  isModalOpen={isModalOpen}
  editingEntry={editingEntry}
  formData={formData}
  handleInputChange={handleInputChange}
  handleFileUpload={handleFileUpload}
  handleSubmit={handleSubmit}
  setIsModalOpen={setIsModalOpen}
  setEditingEntry={setEditingEntry}
  setFormData={setFormData}
  categories={categories}
/>
```

## Migration Guide

Untuk menggunakan struktur baru:

1. Pastikan semua file komponen sudah dibuat di folder yang sesuai
2. Update import di `App.jsx` untuk menggunakan `KPPortfolioNew`
3. Test semua fitur untuk memastikan berfungsi dengan baik
4. Hapus file `KPPortfolio.jsx` lama jika sudah tidak diperlukan

## Troubleshooting

Jika ada error, pastikan:
1. Semua import path sudah benar
2. Semua props yang diperlukan sudah diteruskan
3. Dependencies (lucide-react) sudah terinstall
4. Tailwind CSS sudah dikonfigurasi dengan benar 