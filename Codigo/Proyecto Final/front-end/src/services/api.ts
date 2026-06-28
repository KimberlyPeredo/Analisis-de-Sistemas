import axios from "axios";

const API = "http://127.0.0.1:8000/clientes";

export const api = {
  listar: () => axios.get(API),
  crear: (data:any) => axios.post(API, data),
  actualizar: (id:number,data:any) => axios.put(`${API}/${id}`, data),
  eliminar: (id:number) => axios.delete(`${API}/${id}`)
};