from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .database import get_db
from .models import Matkul

app = FastAPI(title="API KRS dengan PostgreSQL")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DB = Annotated[Session, Depends(get_db)]


class MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF\d{2}-\d{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)
    deskripsi: str | None = None


class MatkulOut(MatkulIn):
    model_config = ConfigDict(from_attributes=True)
    id: int


@app.get("/")
def beranda():
    return {"pesan": "API KRS berjalan"}


@app.get("/matkul", response_model=list[MatkulOut])
def daftar(db: DB):
    return db.scalars(select(Matkul).order_by(Matkul.id)).all()


@app.post("/matkul", response_model=MatkulOut, status_code=201)
def tambah(m: MatkulIn, db: DB):
    baru = Matkul(**m.model_dump())
    db.add(baru)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail=f"Kode {m.kode} sudah ada")
    db.refresh(baru)
    return baru


@app.put("/matkul/{kode}", response_model=MatkulOut)
def ubah(kode: str, m: MatkulIn, db: DB):
    item = db.scalar(select(Matkul).where(Matkul.kode == kode))
    if not item:
        raise HTTPException(status_code=404, detail=f"Mata Kuliah {kode} tidak ditemukan")
    for k, v in m.model_dump().items():
        setattr(item, k, v)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail=f"Kode {m.kode} sudah ada")
    db.refresh(item)
    return item


@app.delete("/matkul/{kode}", status_code=204)
def hapus(kode: str, db: DB):
    item = db.scalar(select(Matkul).where(Matkul.kode == kode))
    if not item:
        raise HTTPException(status_code=404, detail=f"Mata Kuliah {kode} tidak ditemukan")
    db.delete(item)
    db.commit()
