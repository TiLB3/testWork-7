import './App.css'
import {IMGOFPRODUCT} from "./GlobalConstants.ts";
import ProductBlock from "./Components/Product-Block/Product-Block.tsx";
import {useState} from "react";
import type {IProducts} from "./types";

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

  return (
    <div className={"container"}>
      <div className={"order-blocks"}>
        <h2 className={"main-title"}>Order Details</h2>

      </div>

      <div className={"product-blocks"}>
        {products.map((product: IProducts, index) => (
          <ProductBlock
            key={Date.now() * index}
            image={product.image}
            title={product.title}
            price={product.price}
          />
        ))}
      </div>
    </div>
  )
}

export default App
