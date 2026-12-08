"use client";

import { useEffect, useState } from "react";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");

  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState("");
  const [galatForm, setGalatForm] = useState("");
  const [pesanForm, setPesanForm] = useState("");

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

  async function tambah(e) {
    e.preventDefault();
    setGalatForm("");
    setPesanForm("");

    const res = await fetch("http://localhost:8000/matkul", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kode,
        nama,
        sks: Number(sks),
      }),
    });

    if (res.status === 422) {
      const { detail } = await res.json();
      setGalatForm(detail[0].msg);
      return;
    }

    if (res.status === 409) {
      const data = await res.json();
      setGalatForm(data.detail || "Kode mata kuliah sudah ada.");
      return;
    }

    if (!res.ok) {
      setGalatForm("Gagal menyimpan. Coba lagi.");
      return;
    }

    const baru = await res.json();
    setMatkul((prev) => [...prev, baru]);
    setKode("");
    setNama("");
    setSks("");
    setPesanForm("Mata kuliah tersimpan.");
  }

  return (
    <main>
      <h1>Mata Kuliah</h1>

      <form onSubmit={tambah} style={{ display: "grid", gap: "8px", maxWidth: "360px", marginBottom: "20px" }}>
        <div>
          <label htmlFor="kode">Kode: </label>
          <input
            id="kode"
            type="text"
            placeholder="IF25-22099"
            value={kode}
            onChange={(e) => setKode(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="nama">Nama: </label>
          <input
            id="nama"
            type="text"
            placeholder="Kecerdasan Buatan"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="sks">SKS: </label>
          <input
            id="sks"
            type="number"
            placeholder="3"
            value={sks}
            onChange={(e) => setSks(e.target.value)}
          />
        </div>

        {galatForm && <p role="alert" style={{ margin: 0 }}>{galatForm}</p>}
        {pesanForm && <p style={{ color: "green", margin: 0 }}>{pesanForm}</p>}

        <button type="submit">Tambah Mata Kuliah</button>
      </form>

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
