import { useQuery } from "@tanstack/react-query"
import type { Category } from "../types";
import axios from "axios"

export default function CategoriesPage() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await axios.get<Category[]>("https://dummyjson.com/products/categories");
      return res.data;
    } 
  })

  // console.log("CATEGORIES:", data);

  if (isLoading) return <p>Loading categories...</p>;
  if (error || !data) return <p>Error loading categories</p>;

  return (
    <ul>
      {
        data.map( (category) => (
          <li key={category.slug} >
            <a href={category.url}>{ category.name }</a>
          </li>
        ))
      }
    </ul>
  )
}