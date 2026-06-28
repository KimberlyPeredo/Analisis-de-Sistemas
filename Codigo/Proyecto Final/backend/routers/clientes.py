from fastapi import APIRouter, HTTPException
from typing import List
from database import supabase
from schemas import ClienteCreate, ClienteUpdate, ClienteResponse

router = APIRouter()
TABLE = "clientes"

#  GET ALL
@router.get("/", response_model=List[ClienteResponse])
def listar():
    response = supabase.table(TABLE).select("*").execute()
    return response.data


#  GET ONE
@router.get("/{id_cliente}", response_model=ClienteResponse)
def obtener(id_cliente: int):
    response = supabase.table(TABLE)\
        .select("*")\
        .eq("id_cliente", id_cliente)\
        .single()\
        .execute()

    if not response.data:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")

    return response.data


# CREATE
@router.post("/", response_model=ClienteResponse)
def crear(cliente: ClienteCreate):
    response = supabase.table(TABLE)\
        .insert(cliente.model_dump())\
        .execute()

    if not response.data:
        raise HTTPException(status_code=400, detail="Error al crear")

    return response.data[0]


# UPDATE
@router.put("/{id_cliente}", response_model=ClienteResponse)
def actualizar(id_cliente: int, cliente: ClienteUpdate):

    # Verificar existencia
    existe = supabase.table(TABLE)\
        .select("id_cliente")\
        .eq("id_cliente", id_cliente)\
        .single()\
        .execute()

    if not existe.data:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")

    datos = {k: v for k, v in cliente.model_dump().items() if v is not None}

    if not datos:
        raise HTTPException(status_code=400, detail="No hay datos para actualizar")

    response = supabase.table(TABLE)\
        .update(datos)\
        .eq("id_cliente", id_cliente)\
        .execute()

    return response.data[0]


#  DELETE
@router.delete("/{id_cliente}")
def eliminar(id_cliente: int):

    existe = supabase.table(TABLE)\
        .select("id_cliente")\
        .eq("id_cliente", id_cliente)\
        .single()\
        .execute()

    if not existe.data:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")

    supabase.table(TABLE)\
        .delete()\
        .eq("id_cliente", id_cliente)\
        .execute()

    return {"mensaje": "Cliente eliminado correctamente"}