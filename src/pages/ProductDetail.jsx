import { useParams } from "react-router-dom";
import { getProduct } from "../services/api";
import { useEffect, useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!id) return;
    getProduct(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);
  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!product) return <p>No encontrado</p>;
  return (
    <article>
      <img src={product.image} alt={product.title} width={220} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>
        <strong>${product.price}</strong>
      </p>
    </article>
  );
}
