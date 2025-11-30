import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Product } from "../types";

export default function CategoryProductsPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ["category-products", slug],
    queryFn: async () => {
      const res = await axios.get<{ products: Product[] }>(
        `https://dummyjson.com/products/category/${slug}`
      );
      return res.data.products;
    },
    enabled: !!slug,
  });

  if (isLoading) return <p>Loading category products...</p>;
  if (error || !data) return <p>Error loading category products</p>;

  return (
    <div>
      <h1>Products in "{slug}"</h1>

      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "1rem" }}>
        {
          data.map( (product) => (
            <li
              key={product.id}
              style={{
                border: "1px solid #ddd",
                padding: "1rem",
                borderRadius: "8px",
              }}
            >
              <h2>{product.title}</h2>
              <p>{product.price}</p>
            </li>
          ))
        }
      </ul>
    </div>
  );
}

