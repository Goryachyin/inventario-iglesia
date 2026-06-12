import api from "../api/axios";

export const getProductos = async () => {
    return api.get("/productos/");
};

export const getProductoById = async (id) => {
    return api.get(`/productos/${id}/`);
};

export const createProducto = async (producto) => {
    return api.post("/productos/", producto);
};

export const updateProducto = async (id, producto) => {
    return api.put(`/productos/${id}/`, producto);
};

export const deleteProducto = async (id) => {
    return api.delete(`/productos/${id}/`);
};