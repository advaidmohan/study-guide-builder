import axios from "axios";

const api = axios.create({
  baseURL: "https://study-guide-builder.onrender.com/api",
});

export default api;
