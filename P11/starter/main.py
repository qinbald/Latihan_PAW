
# TODO 1: GET /matkul dengan query sks (opsional) dan batas (bawaan 5 + A)
# TODO 2: GET /matkul/{kode}, 404 bila tidak ada
# TODO 3: model MatkulIn dan POST /matkul (201, 409 bila kode sudah ada)
# TODO 4: PUT /matkul/{kode} dan DELETE /matkul/{kode} (204)
# TODO tingkat 3: CORSMiddleware untuk http://localhost:3000

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="API KRS")

DATA: list[dict] = [
    {"kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"kode": "IF25-22017", "nama": "Pengembangan Aplikasi Mobile", "sks": 3},
    {"kode": "IF25-21012", "nama": "Basis Data", "sks": 3},
    {"kode": "IF25-21099", "nama": "Kerja Praktik", "sks": 2},
]

class MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF\d{2}-\d{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)

class MatkulOut(BaseModel):
    id: int

@app.get("/")
def beranda():
    return {"pesan": "API KRS berjalan"}

@app.get("/matkul")
def daftar_matkul(sks: int | None = None, batas: int = 10):
    hasil = DATA
    if sks is not None:
        hasil = [m for m in DATA if m["sks"] == sks]
    return hasil[:batas]

@app.get("/matkul/{kode}")
def detail__matkul(kode: str):
    for m in DATA:
        if m["kode"] == kode:
            return m
    raise HTTPException(status_code=404, detail=f"Mata Kuliah {kode} tidak ditemukan")

# @app.post("/matkul", status_code=201, response_model=MatkulOut)
# def tambah_matkul(item: MatkulIn):
#     for m in DATA:
#         if m["kode"] == item.kode:
#             raise HTTPException(status_code=409, detail=f"Kode {item.kode} sudah ada")
#     baru = item.model_dump()
#     DATA.append(baru)
#     return baru

@app.get("/halo/{nama}")
def halo(nama: str):
    return {"pesan": f"halo, {nama}"}

app.add_middleware(
    CORSMiddleware,
    allow_origins= ["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)