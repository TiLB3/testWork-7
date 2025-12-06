import './App.css'
import {IMGOFPRODUCT} from "./GlobalConstants.ts";
import ProductBlock from "./Product-Block/Product-Block.tsx";
import {useState} from "react";
import type {IProducts} from "./types";

function App() {
  const [products, setProducts] = useState<IProducts[]>([
    {title: 'Hamburger', count: 0, price: 80, image: IMGOFPRODUCT.food},
    {title: 'CheeseBurger', count: 0, price: 90, image: IMGOFPRODUCT.food},
    {title: 'Fries', count: 0, price: 45, image: IMGOFPRODUCT.food},
    {title: 'Coffee', count: 0, price: 70, image: IMGOFPRODUCT.drinks},
    {title: 'Tea', count: 0, price: 50, image: IMGOFPRODUCT.drinks},
    {title: 'Coca-Cola', count: 0, price: 40, image: IMGOFPRODUCT.drinks},
  ]);


  return (
    <>
      <ProductBlock
        image={IMGOFPRODUCT.drinks}
        title={"Coffe"}
        price={80}
      />
    </>
  )
}

export default App
