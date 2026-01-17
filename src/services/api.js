import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api";

export const getOptionData = async () => {
  const res = await axios.get(`${API_URL}/option`);
  return res.data;
};
