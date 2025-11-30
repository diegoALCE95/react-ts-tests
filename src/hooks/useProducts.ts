import { useState, useEffect } from 'react';
import { fetchProducts } from '../api';
import type { Product, AsyncState } from '../types';

export function useProducts() {
  const [state, setState] = useState<AsyncState<Product[]>>({
    status: "loading",
  })

  // const [products, setProducts] = useState<Product[]>([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState<string | null>(null);

  useEffect( () => {
    async function load() {
      try {
        setState({ status: "loading" })

        const data = await fetchProducts();

        setState({ 
          status: "success", 
          data: data.products 
        })

      } catch(err) {
        setState({
          status: "error",
          message: "Failed to load products"
        })
        console.error(err);
      } 
    }

    load();
  }, []);

  return state;
}