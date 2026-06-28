from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime


class ClienteBase(BaseModel):
    nombre: str = Field(..., min_length=1, max_length=100)
    direccion: Optional[str] = Field(None, max_length=150)
    telefono: Optional[str] = Field(min_length=6, max_length=10)
    ciudad: Optional[str] = Field(None, max_length=100)
    foto: Optional[str] = None


class ClienteCreate(ClienteBase):
    pass


class ClienteUpdate(BaseModel):
    nombre: Optional[str] = None
    direccion: Optional[str] = None
    telefono: Optional[str] = None
    ciudad: Optional[str] = None

    foto: Optional[str] = None


class ClienteResponse(ClienteBase):
    id_cliente: int
    fecha_registro: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)