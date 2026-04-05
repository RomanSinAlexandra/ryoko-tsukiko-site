import { useState } from "react";
import ProductDetails from "../components/ProductDetails";
import ProductActions from "../components/ProductActions";

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);

  const product = {
    id: 1,
    name: "Ноутбук ASUS",
    description: "Потужний ноутбук для роботи та ігор",
    price: 25000,
    rating: 4,
    image: "https://via.placeholder.com/200"
  };

  const handleBuy = () => {
    alert(`Куплено ${quantity} шт. товару: ${product.name}`);
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <ProductDetails product={product} />
      <ProductActions
        quantity={quantity}
        setQuantity={setQuantity}
        onBuy={handleBuy}
        rating={product.rating}
      />
    </div>
  );
};

export default ProductPage;