import { useEffect, useState } from "react";
import { api } from "./services/api";
import type { Cliente } from "./types";
import "bulma/css/bulma.min.css";
import "./App.css";

export default function App() {

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [form, setForm] = useState({
    nombre: "",
    direccion: "",
    telefono: "",
    ciudad: "",
    foto: ""
  });

  const cargar = async () => {
    const { data } = await api.listar();
    setClientes(data);
  };

  useEffect(() => { cargar() }, []);

  const guardar = async (e: any) => {
    e.preventDefault();
    if (editId) {
      await api.actualizar(editId, form);
    } else {
      await api.crear(form);
    }
    setModal(false);
    cargar();
  };

  const editar = (c: Cliente) => {
    setEditId(c.id_cliente);
    setForm({
      nombre: c.nombre,
      direccion: c.direccion || "",
      telefono: c.telefono || "",
      ciudad: c.ciudad || "",
      foto: c.foto || ""
    });
    setModal(true);
  };

  const eliminar = async (id: number) => {
    if (confirm("¿Eliminar cliente?")) {
      await api.eliminar(id);
      cargar();
    }
  };

  return (
    <div className="has-text-centered">
      <img src="/logo.jpg" alt="Logo" style={{ width: "225px",marginRight: "12px" }} />
      <h1 className="title has-text-primary">💧 AGUAS DEL INCA</h1>
      <h3 className="title has-text-primary">👥 Registro de Clientes</h3>

      <button
        className="button is-primary mb-3"
        onClick={() => {
          setModal(true);
          setEditId(null);
          setForm({
            nombre: "",
            direccion: "",
            telefono: "",
            ciudad: "",
            foto: ""
          });
        }}
      >
        + Nuevo Cliente
      </button>

      {/* TABLA */}
      <div className="box">
        <table className="table is-fullwidth is-striped">
          <thead>
            <tr>
              <th>Foto</th>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Ciudad</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.map(c => (
              <tr key={c.id_cliente}>
                <td>
                  <img
                    src={c.foto || "https://via.placeholder.com/50"}
                    width="50"
                    style={{ borderRadius: "0%" }}
                  />
                </td>
                <td>{c.nombre}</td>
                <td>{c.telefono}</td>
                <td>{c.ciudad}</td>
                <td>
                  <button
                    className="button is-info is-light mr-2"
                    onClick={() => editar(c)}
                  >
                    Editar
                  </button>

                  <button
                    className="button is-danger is-light"
                    onClick={() => eliminar(c.id_cliente)}
                  >
                    Borrar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* MODAL */}
      <div className={`modal ${modal ? "is-active" : ""}`}>
        <div
          className="modal-background"
          onClick={() => setModal(false)}
        ></div>

        <div className="modal-card">

          {/* HEADER */}
          <header className="modal-card-head">
            <p className="modal-card-title">
              {editId ? "Editar Cliente" : "Nuevo Cliente"}
            </p>
            <button
              className="delete"
              onClick={() => setModal(false)}
            ></button>
          </header>

          {/* BODY */}
          <section className="modal-card-body">

            <form onSubmit={guardar}>

              <div className="field">
                <label className="label">Nombre</label>
                <input
                  className="input"
                  placeholder="Ingrese nombre"
                  value={form.nombre}
                  onChange={e => setForm({ ...form, nombre: e.target.value })}
                  required
                />
              </div>

              <div className="field">
                <label className="label">Dirección</label>
                <input
                  className="input"
                  placeholder="Ingrese dirección"
                  value={form.direccion}
                  onChange={e => setForm({ ...form, direccion: e.target.value })}
                />
              </div>

              <div className="field">
                <label className="label">Teléfono</label>
                <input
                  className="input"
                  placeholder="Ingrese teléfono"
                  value={form.telefono}
                  onChange={e => setForm({ ...form, telefono: e.target.value })}
                />
              </div>

              <div className="field">
                <label className="label">Ciudad</label>
                <input
                  className="input"
                  placeholder="Ingrese ciudad"
                  value={form.ciudad}
                  onChange={e => setForm({ ...form, ciudad: e.target.value })}
                />
              </div>

              <div className="field">
                <label className="label">Foto (URL)</label>
                <input
                  className="input"
                  placeholder="https://..."
                  value={form.foto}
                  onChange={e => setForm({ ...form, foto: e.target.value })}
                />
              </div>

              <button className="button is-success mt-3 is-fullwidth">
                Guardar
              </button>

            </form>

          </section>
        </div>
      </div>

    </div>
  );
}