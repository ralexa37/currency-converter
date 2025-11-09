import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export async function getExchangeRate(from, to, amount) {
  const accessKey = process.env.ACCESS_KEY;
  const url = `https://api.exchangerate.host/convert?access_key=${accessKey}&from=${from}&to=${to}&amount=${amount}&format=1`;
  
  const response = await axios.get(url);
  return response.data.result;
}
