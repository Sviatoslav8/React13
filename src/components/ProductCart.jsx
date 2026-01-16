import "../styles/ProductCart.css"

const ProductCart = ({productId,products,img,currentUser,name,stock,stockCart,onSetProduct,onSetCart}) => {
  const stockProduct = products.find(p=>p.id===productId);
  const incrementProduct = () => {
  onSetProduct(prev =>
    prev.map(p =>
      p.id === productId && p.stock > 0
        ? { ...p, stock: p.stock - 1 }
        : p
    )
  );

  onSetCart(prev =>
    prev.map(c =>
      c.id !== currentUser.id
        ? c
        : {
            ...c,
            products: c.products.map(p =>
              p.idProduct === productId
                ? { ...p, stockCart: p.stockCart + 1 }
                : p
            )
          }
    )
  );
};
  const decrementProduct = () => {
  onSetProduct(prev =>
    prev.map(p =>
      p.id === productId
        ? { ...p, stock: p.stock + 1 }
        : p
    )
  );

  onSetCart(prev =>
    prev.map(c =>
      c.id !== currentUser.id
        ? c
        : {
            ...c,
            products: c.products.map(p =>
              p.idProduct === productId && p.stockCart > 1
                ? { ...p, stockCart: p.stockCart - 1 }
                : p
            )
          }
    )
  );
};
  return (
    <div className="container-product-cart">
      <img src={img} alt="" className="img-product-cart"/>
      <h3 className="name-product-cart">{name}</h3>
      {stockProduct.stock > 0 ? <p className="stock-product-cart">В наявності {stockProduct.stock}</p>:<p className="no-stock-product-cart">Немає в наявності</p>}
      <div className="btn-change-stock">
        <div className="btn-item">
            <button className="decrement-btn" onClick={decrementProduct}>-</button>
            <p className="stock-product-cart-user">{stockCart}</p>
            <button className="increment-btn" onClick={incrementProduct}>+</button>
        </div>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5PED8EDuL1-CrC0hTbDEoLzeNpDCr7RzCbQ&s" className="remove-product-cart" alt="" />
      </div>
    </div>
  )
}

export default ProductCart
