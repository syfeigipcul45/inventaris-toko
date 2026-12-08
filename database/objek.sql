-- objek.sql — objek database untuk laporan (MySQL 8.0 / MariaDB 10.6+).
-- db-reset.mjs menjalankan file ini setelah inventaris.sql.

USE inventaris_toko;

CREATE OR REPLACE VIEW v_penjualan_harian AS
SELECT
    DATE(waktu) AS tanggal,
    COUNT(*) AS transaksi,
    COALESCE(SUM(total), 0) AS penjualan
FROM transaksi
GROUP BY DATE(waktu);
