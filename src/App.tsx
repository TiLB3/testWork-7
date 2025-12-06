import './App.css'
import {IMGOFPRODUCT} from "./GlobalConstants.ts";
import ProductBlock from "./Components/Product-Block/Product-Block.tsx";
import {useState} from "react";
import type {IProducts} from "./types";
import OrderBlock from "./Components/Order-block/Order-block.tsx";

function App() {
  const [products, setProducts] = useState<IProducts[]>([
    {title: 'Hamburger', count: 0, price: 80, image: IMGOFPRODUCT.food},
    {title: 'Coffee', count: 0, price: 70, image: IMGOFPRODUCT.drinks},
    {title: 'CheeseBurger', count: 0, price: 90, image: IMGOFPRODUCT.food},
    {title: 'Tea', count: 0, price: 50, image: IMGOFPRODUCT.drinks},
    {title: 'Fries', count: 0, price: 45, image: IMGOFPRODUCT.food},
    {title: 'Coca-Cola', count: 0, price: 40, image: IMGOFPRODUCT.drinks},
  ]);

  const [orderList, setOrderList] = useState<IProducts[]>([]);

  const calcIngredient = (operation: string, nameOfProduct: string) => {
    const indexOfProducts = products.findIndex(({title}) => title === nameOfProduct);

    const newProducts = [...products];
    const newProduct = {...newProducts[indexOfProducts]};

    if (operation === '-') {
      newProduct.count = 0;
    } else if (operation === '+') {
      newProduct.count++;
    } else {
      console.log('not found this operations');
      return;
    }

    newProducts[indexOfProducts] = newProduct;
    const newListOfProducts: IProducts[] = [];

    newProducts.forEach((item) => {
      const order = {
        title: item.title,
        count: item.count,
        price: item.price
      };

      if (order.count > 0) {
        newListOfProducts.push(order);
      }
    });

    setProducts(newProducts);
    // getTotalPrice(newProducts);
    setOrderList(newListOfProducts);
  };

  return (
    <div className={"container"}>
      <div className={"order-blocks"}>
        <h2 className={"main-title"}>Order Details</h2>
        {orderList.map((item, index) => (
          <OrderBlock
            key={Date.now() * index}
            count={item.count}
            title={item.title}
            price={item.price}
            deleteProduct={() => calcIngredient('-', item.title)}
          />
        ))}
      </div>

      <div className={"product-blocks"}>
        {products.map((product: IProducts, index) => (
          <ProductBlock
            key={Date.now() * index}
            image={product.image}
            title={product.title}
            price={product.price}
            addProduct={() => calcIngredient('+', product.title)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
