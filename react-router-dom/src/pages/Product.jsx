import { useParams, useNavigate } from "react-router-dom";

export default function Product() {
  const { id } = useParams();
  const nav = useNavigate();

  return (
    <div>
      <h1>Product {id}</h1>
      <p>Details for product id: {id}</p>
      <button onClick={() => nav(-1)}>Go Back</button>
    </div>
  );
}
