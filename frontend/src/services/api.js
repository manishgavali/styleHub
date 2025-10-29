import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3001/api",
  timeout: 15000
});

const token = localStorage.getItem("token");
if (token) API.defaults.headers.common["Authorization"] = `Bearer ${token}`;

export default API;