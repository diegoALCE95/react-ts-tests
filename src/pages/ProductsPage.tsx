import { Link } from "react-router-dom"
import { useProductsQuery } from "../hooks/useProductsQuery";

export default function ProductsPage() {

  const { data, error, isLoading } = useProductsQuery();

  if ( isLoading ) return <p>Loading products...</p>;
  if ( error || !data ) return <p>Error loading products.</p>;

  return (
    <ul>
      { data.products.map( (product) => (
        <li
          key={product.id}
          style={{
            border: "1px solid #ddd",
            padding: "1rem",
            borderRadius: "8px",
          }}
        >
          <Link to={`/products/${product.id}`}>
            <h2>{product.title}</h2>
            <p>{product.price}</p>
          </Link>
        </li>
      )) }
    </ul>
  );
}
