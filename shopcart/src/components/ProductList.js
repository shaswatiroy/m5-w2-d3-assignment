import ProductItem from "./ProductItem";

const ProductList = ({ products, cart, onAdd, onRemove, onShowPopup }) => {
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          cart={cart}
          onAdd={onAdd}
          onRemove={onRemove}
          onShowPopup={onShowPopup}
        />
      ))}
    </div>
  );
};

export default ProductList;
