
import axios from "axios";

const api = axios.create({
  baseURL: "https://healthlink-backend-1oyl.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

export default api;
