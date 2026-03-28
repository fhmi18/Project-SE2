# TokoBersama API

REST API untuk platform e-commerce "TokoBersama" yang mengelola kategori produk, seller, produk, dan order dengan transaksi database yang aman.

## 📋 Requirement

- **Node.js** v14+
- **MySQL** v5.7+
- **Express.js** v5.2.1
- **mysql2** v3.20.0

## 🚀 Instalasi

### 1. Clone Repository

```bash
git clone <repository-url>
cd tokobersama-api
```

### 2. Install Dependencies

```bash
npm install
```

Pastikan file `package.json` sudah ada dengan dependencies:

```json
{
  "dependencies": {
    "express": "^5.2.1",
    "mysql2": "^3.20.0"
  }
}
```

### 3. Konfigurasi Database

#### a. Membuat Database dengan Seed

```bash
# Pastikan MySQL service sudah running, lalu jalankan:
node seed.js
```

Script ini akan:

- Membuat database `db_tokobersama`
- Membuat 4 tabel utama: `kategori`, `seller`, `produk`, `order`
- Insert data awal (sample data)

#### b. Konfigurasi Connection (Opsional)

Jika MySQL menggunakan user/password berbeda, edit file [`db/connection.js`](db/connection.js):

```javascript
const db = mysql.createPool({
  host: "localhost", // Ganti jika MySQL di server lain
  user: "root", // Ganti dengan username MySQL Anda
  password: "", // Ganti dengan password MySQL Anda
  database: "db_tokobersama",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
```

## 🏃 Cara Menjalankan Server

### Production Mode

```bash
node app.js
```

### Development Mode (Auto-reload dengan Nodemon)

```bash
npm run dev
```

> **Catatan**: Pastikan `nodemon` terinstall. Jika belum, install dengan: `npm install --save-dev nodemon` dan pastikan `package.json` punya script: `"dev": "nodemon app.js"`

Server akan berjalan di: **http://localhost:3002**

Jika berhasil, akan melihat output:

```
Successfully
Server berjalan di http://localhost:3002
```

## 📁 Struktur Project

```
tokobersama-api/
├── app.js                    # Entry point server
├── package.json              # Dependencies & scripts
├── schema.sql                # Database schema & seed data
├── seed.js                   # Script untuk setup database
├── README.md                 # Dokumentasi ini
│
├── db/
│   └── connection.js         # MySQL connection pool
│
├── controllers/              # Business logic
│   ├── kategoriController.js
│   ├── sellerController.js
│   ├── produkController.js
│   ├── orderController.js
│   └── statistikController.js
│
├── models/                   # Database queries
│   ├── kategoriModel.js
│   ├── sellerModel.js
│   ├── produkModel.js
│   ├── orderModel.js
│   └── statistikModel.js
│
├── routes/                   # API endpoints
│   ├── kategoriRoutes.js
│   ├── sellerRoutes.js
│   ├── produkRoutes.js
│   ├── orderRoutes.js
│   └── statistikRoutes.js
│
└── middlewares/
    └── logger.js             # Request logging middleware
```

## 🔌 API Endpoints

### Kategori

| Method | Endpoint        | Deskripsi             |
| ------ | --------------- | --------------------- |
| GET    | `/kategori`     | Ambil semua kategori  |
| GET    | `/kategori/:id` | Ambil detail kategori |
| POST   | `/kategori`     | Buat kategori baru    |
| PUT    | `/kategori/:id` | Update kategori       |
| DELETE | `/kategori/:id` | Hapus kategori        |

### Seller

| Method | Endpoint             | Deskripsi                 |
| ------ | -------------------- | ------------------------- |
| GET    | `/seller`            | Ambil semua seller        |
| GET    | `/seller/:id`        | Ambil detail seller       |
| GET    | `/seller/:id/produk` | Ambil produk milik seller |
| POST   | `/seller`            | Daftar seller baru        |
| PUT    | `/seller/:id`        | Update data seller        |
| DELETE | `/seller/:id`        | Hapus seller              |

### Produk

| Method | Endpoint                | Deskripsi                 |
| ------ | ----------------------- | ------------------------- |
| GET    | `/produk`               | Ambil semua produk        |
| GET    | `/produk?kategori=1`    | Filter produk by kategori |
| GET    | `/produk?search=laptop` | Cari produk by nama       |
| GET    | `/produk/:id`           | Ambil detail produk       |
| POST   | `/produk`               | Tambah produk baru        |
| PUT    | `/produk/:id`           | Update produk             |
| DELETE | `/produk/:id`           | Hapus produk              |

### Order

| Method | Endpoint            | Deskripsi                     |
| ------ | ------------------- | ----------------------------- |
| GET    | `/order`            | Ambil semua order             |
| GET    | `/order/:id`        | Ambil detail order            |
| POST   | `/order`            | Buat order baru               |
| PUT    | `/order/:id/status` | Update status order           |
| DELETE | `/order/:id`        | Hapus order & kembalikan stok |

### Statistik

| Method | Endpoint     | Deskripsi                                             |
| ------ | ------------ | ----------------------------------------------------- |
| GET    | `/statistik` | Ambil statistik: total produk, seller, order, revenue |

---

## 🧪 Tools untuk Testing API

Untuk testing API endpoint, gunakan salah satu tools berikut:

- **Postman** (https://www.postman.com/) - Desktop & Web app
- **Thunder Client** (VS Code Extension) - Built-in di VS Code
- **REST Client** (VS Code Extension) - Send request langsung dari file `.rest`
- **curl** (Command line) - Bawaan di terminal

**Contoh dengan curl:**

```bash
curl -X GET http://localhost:3002/statistik
curl -X POST http://localhost:3002/order \
  -H "Content-Type: application/json" \
  -d '{"id_produk":1,"jumlah":2}'
```

---

## 📝 Contoh Request/Response

### POST /order (Buat Order dengan Transaction)

**Request:**

```json
{
  "id_produk": 1,
  "jumlah": 2
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Order berhasil dibuat, stok otomatis dikurangi",
  "data": {
    "id_order": 5,
    "id_produk": 1,
    "jumlah": 2,
    "total_harga": 30000000,
    "status": "pending"
  }
}
```

### GET /statistik

**Response (200):**

```json
{
  "success": true,
  "message": "Berhasil mengambil data statistik TokoBersama",
  "data": {
    "total_produk": 5,
    "total_seller": 5,
    "total_order": 5,
    "total_revenue": 15835000
  }
}
```

---

## ✨ Fitur Utama

### ✅ Requirement Wajib

- **Validasi Input**: Setiap POST/PUT memvalidasi field wajib dengan pesan error informatif
- **Transaksi MySQL**: Order menggunakan `BEGIN`, `COMMIT`, `ROLLBACK` dengan row locking (`FOR UPDATE`)
- **Response Konsisten**: Format JSON terstruktur `{ success, message, data }`
- **Pisah Koneksi DB**: `db/connection.js` di-require oleh semua models
- **Framework**: Express.js + mysql2/promise

### 🎁 Bonus Features

- **Middleware Logging**: Setiap request di-log dengan timestamp, method, path
- **Endpoint Statistik**: Total produk, seller, order, dan revenue dari order selesai
- **Async/Await**: Seluruh database query menggunakan mysql2/promise
- **Query Optimization**: JOIN dengan kategori & seller, filter kategori & search di produk

---

## 🔐 Catatan Security

- **Connection Pool**: Menggunakan pool untuk reuse connection dan prevent connection leak
- **Prepared Statements**: Semua query menggunakan `?` placeholder untuk prevent SQL Injection
- **Row Locking**: Query order menggunakan `FOR UPDATE` untuk prevent race condition
- **Email UNIQUE**: Seller email di-set UNIQUE di schema untuk prevent duplikasi

---

## 📌 Troubleshooting

### ❌ Error: "Error connecting to database"

**Solusi:**

- Pastikan MySQL service running: `mysql -u root -p`
- Cek konfigurasi host/user/password di `db/connection.js`

### ❌ Error: "database db_tokobersama doesn't exist"

**Solusi:**

```bash
node seed.js
```

### ❌ Error: "Stok produk tidak mencukupi"

**Solusi:** Pastikan stok produk cukup untuk jumlah order yang diminta

---

**Last Updated:** 2026-03-24  
**Project Version:** 1.0.0
