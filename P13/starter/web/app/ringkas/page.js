"use client";

import { useRef, useState } from "react";

const API = "http://localhost:8000";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const [kategori, setKategori] = useState("");
  const [hasilEdit, setHasilEdit] = useState("");
  const kendali = useRef(null);

  async function ringkas(e) {
    e.preventDefault();
    kendali.current = new AbortController();
    setMemuat(true);
    setGalat("");
    setKategori("");
    setHasilEdit("");

    try {
      const r = await fetch(`${API}/ringkas`, {
        method: "POST",
        signal: kendali.current.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
      });

      if (!r.ok) {
        if (r.status === 502) {
          throw new Error("Layanan AI sedang bermasalah (502). Coba lagi.");
        }
        throw new Error(`Permintaan gagal (status ${r.status}).`);
      }

      const data = await r.json();
      setKategori(data.kategori);
      setHasilEdit(data.poin.join("\n"));
    } catch (e) {
      if (e.name !== "AbortError") {
        setGalat(e.message || "Gagal menghubungi server. Coba lagi.");
      }
    } finally {
      setMemuat(false);
    }
  }

  function batalkan() {
    kendali.current?.abort();
  }

  return (
    <main style={{ maxWidth: "640px", display: "grid", gap: "12px" }}>
      <h1>Ringkas pengumuman</h1>

      <form onSubmit={ringkas} style={{ display: "grid", gap: "8px" }}>
        <textarea
          rows={6}
          placeholder="Tempel teks pengumuman (minimal 50 karakter)..."
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
        />

        <div style={{ display: "flex", gap: "8px" }}>
          <button type="submit" disabled={memuat}>
            {memuat ? "Memuat..." : "Ringkas"}
          </button>
          {memuat && (
            <button type="button" onClick={batalkan}>
              Batal
            </button>
          )}
        </div>
      </form>

      {memuat && <p>Sedang meringkas pengumuman... (perkiraan 5–15 detik)</p>}
      {galat && <p role="alert">{galat}</p>}

      {hasilEdit && (
        <section style={{ display: "grid", gap: "8px" }}>
          <p style={{ margin: 0 }}>
            <strong>Dibuat AI</strong> · Kategori: <span>{kategori}</span>
          </p>
          <textarea
            rows={5}
            aria-label="Hasil ringkasan yang dapat diedit"
            value={hasilEdit}
            onChange={(e) => setHasilEdit(e.target.value)}
          />
        </section>
      )}
    </main>
  );
}
