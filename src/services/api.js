
import axios from "axios";

const api = axios.create({
    baseURL: "https://dummyjson.com",
    timeout: 20000,
});

export const getProduct = (id, signal) =>
    api.get(`/products/${id}`, { signal });
