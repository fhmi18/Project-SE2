CREATE DATABASE IF NOT EXISTS db_tokobersama;
USE db_tokobersama;

CREATE TABLE IF NOT EXISTS kategori (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(100) NOT NULL,
    deskripsi TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS seller (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_toko VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    no_hp VARCHAR(20) NOT NULL,
    alamat TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS produk (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(255) NOT NULL,
    harga INT NOT NULL,
    stok INT NOT NULL,
    id_kategori INT NOT NULL,
    id_seller INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_kategori) REFERENCES kategori(id) ON DELETE RESTRICT,
    FOREIGN KEY (id_seller) REFERENCES seller(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `order` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_produk INT NOT NULL,
    jumlah INT NOT NULL,
    total_harga INT NOT NULL,
    status ENUM('pending', 'proses', 'selesai', 'batal') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_produk) REFERENCES produk(id) ON DELETE RESTRICT
);

INSERT INTO kategori (nama_kategori, deskripsi) VALUES
('Elektronik', 'Berbagai macam gadget dan perangkat elektronik'),
('Pakaian Pria', 'Kemeja, kaos, celana, dan aksesoris pria'),
('Pakaian Wanita', 'Gaun, rok, blouse, dan aksesoris wanita'),
('Buku', 'Buku fiksi, non-fiksi, dan pelajaran'),
('Kesehatan', 'Obat-obatan, vitamin, dan alat kesehatan');

INSERT INTO seller (nama_toko, email, no_hp, alamat) VALUES
('DigiTech Indo', 'adminDigi@Digistore.com', '088210094890', 'Jl. Boulevard No. 12, Jakarta'),
('Fashion Pria', 'Fashion01@Fashionpria.id', '088210094890', 'Jl. batu alam 1, Depok'),
('Fashion Wanita', 'Fashion02@Fashionwanita.com', '088210094890', 'Jl. Malioboro No. 10, Yogyakarta'),
('Buku Pintar', 'BPI@bukupintar.co.id', '088210094890', 'Jl. Pahlawan No. 2, Surabaya'),
('Apotek', 'cs@apotek.com', '088210094890', 'Jl. Gatot Subroto No. 8, Medan');

INSERT INTO produk (nama, harga, stok, id_kategori, id_seller) VALUES
('Laptop Asus ROG', 15000000, 10, 1, 1),
('Kemeja Flanel Lengan Panjang', 150000, 50, 2, 2),
('Gamis Syari Elegan', 250000, 30, 3, 3),
('Buku Pemrograman dasar', 95000, 100, 4, 4),
('Vitamin C 1000mg', 45000, 200, 5, 5);

INSERT INTO `order` (id_produk, jumlah, total_harga, status) VALUES
(1, 1, 15000000, 'selesai'),
(2, 2, 300000, 'proses'),
(3, 1, 250000, 'pending'),
(4, 3, 285000, 'selesai'),
(5, 5, 225000, 'batal');