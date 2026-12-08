"use client";

import { useEffect, useState } from "react";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/matkul")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data mata kuliah");
        return res.json();
      })
      .then((data) => {
        setMatkul(data);
        setGalat("");
      })
      .catch((err) => {
        console.error("Gagal fetch:", err);
        setGalat("Gagal terhubung ke API.");
      })
      .finally(() => setMemuat(false));
  }, []);

  return (
    <main>
      <h1>Mata Kuliah</h1>
      {memuat && <p>Memuat...</p>}
      {galat && <p role="alert">{galat}</p>}
      <ul>
        {matkul.map((item) => (
          <li key={item.kode}>
            <strong>{item.kode}</strong> — {item.nama} ({item.sks} SKS)
          </li>
        ))}
      </ul>
    </main>
  );
}
