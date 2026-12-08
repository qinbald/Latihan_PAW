-- Nomor 2: Tambah data diri ke tabel mahasiswa dan ambil 3 mata kuliah ke krs (semester 3)
INSERT INTO mahasiswa (nim, nama)
VALUES ('124140130', 'Stevan Immanuel Simbolon');

INSERT INTO krs (mahasiswa_id, matkul_id, semester)
VALUES
  (4, 1, 5),
  (4, 2, 5),
  (4, 3, 5);

-- Nomor 3: Query KRS lengkap semester 3 dengan JOIN tiga tabel
SELECT m.nama AS mahasiswa, k.nama AS matkul, k.sks
FROM krs
JOIN mahasiswa m ON m.id = krs.mahasiswa_id
JOIN matkul k    ON k.id = krs.matkul_id
WHERE krs.semester = 3;
