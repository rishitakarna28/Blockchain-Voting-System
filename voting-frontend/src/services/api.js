import axios from "axios";

const api = axios.create({
    baseURL: "https://blockchain-voting-system-dx19.onrender.com/api"
});

export default api;