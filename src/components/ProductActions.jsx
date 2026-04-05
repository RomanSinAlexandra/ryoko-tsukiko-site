import StarRating from "../components/atoms/StarRating/StarRating";
import Button from "../components/atoms/Button/Button";

const ProductActions = ({ quantity, setQuantity, onBuy, rating }) => {
  return (
    <div>
      <StarRating rating={rating} />

      <div style={{ margin: "10px 0" }}>
        <button onClick={() => setQuantity(quantity - 1)} disabled={quantity <= 1}>
          -
        </button>

        <span style={{ margin: "0 10px" }}>{quantity}</span>

        <button onClick={() => setQuantity(quantity + 1)}>+</button>
      </div>

      <Button onClick={onBuy}>
        Купити
      </Button>
    </div>
  );
};

export default ProductActions;