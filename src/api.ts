import axios from 'axios';
import type { ProductsResponse } from './types';

const API_BASE = 'https://dummyjson.com';

// function delay(ms: number) {
//   return new Promise(res => setTimeout(res, ms));
// }

export async function fetchProducts() {
  // await delay(1500);
  const res = await axios.get<ProductsResponse>(`${API_BASE}/products`);
  return res.data;
}

