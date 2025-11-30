import { useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { Product } from "../types"

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await axios.get<Product>(`https://dummyjson.com/products/${id}`);

      return res.data;
    }
  })

  if (isLoading) return <p>Loading product...</p>;
  if (error || !data) return <p>Error loading product</p>;

  return (
    <div>
      <h1>{data.title}</h1>
      <p>{data.price}</p>
      <p>{data.description}</p>
    </div>
  )
}