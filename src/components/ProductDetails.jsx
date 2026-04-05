const ProductDetails = ({ product }) => {
  return (
    <div>
      <img src={product.image} alt={product.name} width="200" />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h3>{product.price} грн</h3>
    </div>
  );
};

export default ProductDetails;