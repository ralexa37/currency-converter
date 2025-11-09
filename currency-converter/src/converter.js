import { getExchangeRate } from "./api.js";

export async function convertCurrency(from, to, amount) {
  const rate = await getExchangeRate(from, to, amount);
  return amount * rate;
}
