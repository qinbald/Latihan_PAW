// TODO 1.2: tampilkan 3 + (A mod 3) KartuMatkul dengan map dan key
// TODO 2: tombol Ambil mata kuliah, total SKS di atas, batas 20 + B SKS (butuh "use client")
// TODO 3: ganti array tetap dengan data dari /matkul.json (useEffect, teks memuat, pesan gagal)

"use client";
import KartuMatkul from "../components/KartuMatkul";
import {useEffect, useState} from "react";

export default function Beranda() {
  const [pesan, setPesan] = useState("memuat");

  useEffect(()=> {
    fetch("http://localhost:8000/")
      .then((res) => res.json())
      .then((data) => setPesan(data.pesan))
      .catch((err) => {
        console.error("Gagal fetch:", err);
        setPesan("Gagal terhubung ke API");
      });
  }, []);

  return (
    <main>
      <h1>Mata Kuliah</h1>
      <p>{pesan}</p>
    </main>
  );
}


const matkul = [
  { kode: "IF25-22014", nama: "Pengembangan Aplikasi Web", sks: 3 },
];
