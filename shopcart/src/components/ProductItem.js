const ProductItem = ({ product, cart, onAdd, onRemove, onShowPopup }) => {
  const quantity = cart[product.id] ? cart[product.id].quantity : 0;

  return (
    <div className="product-item">
      <img src={product.image} alt={product.name} onClick={() => onShowPopup(product)} />
      <div className="product-info">
        <h3>{product.name}</h3>
      </div>
      <div className="quantity-controls">
        <button onClick={() => onAdd(product)}>+</button>
        <span>{quantity}</span>
        <button onClick={() => onRemove(product.id)} disabled={quantity === 0}>-</button>
      </div>
    </div>
  );
};

export default ProductItem;
