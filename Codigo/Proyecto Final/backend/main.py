from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import clientes

app = FastAPI(
    title="API de Clientes",
    description="CRUD de clientes con FastAPI + Supabase",
    version="1.0.0"
)

# CORS (permite conexión con React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rutas
app.include_router(
    clientes.router,
    prefix="/clientes",
    tags=["Clientes"]
)

# Ruta raíz
@app.get("/")
def root():
    return {"message": "API de clientes funcionando correctamente"}