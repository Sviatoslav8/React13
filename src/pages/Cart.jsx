import ProductCart from "../components/ProductCart"
import "../styles/Cart.css"
import NotProductsCart from "./NotProductsCart"

const Cart = ({product,currentUser,onSetProducts,onSetCart,products}) => {
    if(!product) return <NotProductsCart/>;
    const renderProduct = product.find(p=>p.id === currentUser.id);
    
  return (
    <div className="container-cart">
      <div className="flex-cart">
        <div>
          <h2 className="title-cart">Мій кошик</h2>
        </div>
        <div className="item-product-cart">
           {renderProduct.products.map(p=>(
            <ProductCart key={p.idProduct} currentUser={currentUser} products={products} onSetCart={onSetCart} onSetProduct={onSetProducts} productId={p.idProduct} name={p.productName} stock={p.stock} stockCart={p.stockCart} img={p.img}/>
          ))} 
        </div>
        <div className="container-btn-order">
          <button className="btn-order-cart">Зробити замовлення</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
