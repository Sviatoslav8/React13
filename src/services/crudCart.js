import { update } from "./crud";
import { useNavigate } from "react-router-dom";

// export const addCart = (product,currentUser,cart,onSetCart,onSetProduct,products)=>{
//     if(currentUser === null) return useNavigate("/registration");
//     if(product[0].stock == 0) return;
//     let checkCart;
//     if(cart !== null){
//         checkCart = cart.filter(c => c.id === currentUser.id);
//     }
//     else{
//         onSetCart([{id:currentUser.id,products:[{idProduct:product[0].id,productName:product[0].name,stock:product[0].stock,stockCart: 1,img:product[0].img}]}])
//         return
//     }
    
//     if(!checkCart){
//         onSetCart([...cart,{id:currentUser.id,products:[{idProduct:product[0].id,productName:product[0].name,stock:product[0].stock,stockCart: 1,img:product[0].img}]}]);
//     }else{
//         const addToCart = cart.filter(c => c.id !== currentUser.id);
//         const productUpdate = products.filter(p=>p.id === product[0].id);
//         productUpdate[0].stock -= 1;
//         update(productUpdate,products,onSetProduct);
//         onSetCart([...addToCart,{id:currentUser.id,products:[{idProduct:product[0].id,productName:product[0].name,stock:product[0].stock,stockCart: stockCart+=1,img:product[0].img}]}]);
//     }
// }

export const addCart = (product,currentUser,cart,onSetCart,onSetProduct,products) => {
  if (!currentUser) return alert("Зареєструйтесь або увійдіть в акаунт");

  const item = product[0];
  if (item.stock === 0) return;

  let newCart = cart ? [...cart] : [];

  let userCart = newCart.find(c => c.id === currentUser.id);

  if (!userCart) {
    newCart.push({
      id: currentUser.id,
      products: [
        {
          idProduct: item.id,
          productName: item.name,
          stock: item.stock - 1,
          stockCart: 1,
          img: item.img
        }
      ]
    });
  } else {
    const productInCart = userCart.products.find(
      p => p.idProduct === item.id
    );

    if (productInCart) {
      productInCart.stockCart += 1;
    } else {
      userCart.products.push({
        idProduct: item.id,
        productName: item.name,
        stock: item.stock - 1,
        stockCart: 1,
        img: item.img
      });
    }
  }

  const updatedProducts = products.map(p =>
    p.id === item.id ? { ...p, stock: p.stock - 1 } : p
  );

  onSetProduct(updatedProducts);
  onSetCart(newCart);
};

export const removeValueCart = (product,currentUser,cart,onSetCart,onSetProduct,products)=>{
    const searchId = cart.products.filter(p=>p.idProduct == product.id);
    if(searchId[0].stock == 1) return
    const productUpdate = products.filter(p=>p.id === product[0].id);
    productUpdate[0].stock += 1;
    update(productUpdate,products,onSetProduct);
    const removeToCart = cart.filter(c => c.id !== currentUser.id);
    onSetCart([...removeToCart,{id:currentUser.id,products:[{idProduct:product[0].id,productName:product[0].name,stock:product[0].stock,stockCart: stockCart-=1,img:product[0].img}]}]);
}