import { useState } from 'react';
import type { IProducts } from '../../types';
import { IMGOFPRODUCT } from '../../GlobalConstants.ts';
import OrderBlocks from '../../Components/OrderBlocks/OrderBlocks.tsx';
import ProductBlocks from '../../Components/ProductBlocks/ProductBlocks.tsx';


const ProductShopPage = () => {
  const [products, setProducts] = useState<IProducts[]>([
    { title: 'Hamburger', count: 0, price: 80, image: IMGOFPRODUCT.food },
    { title: 'Coffee', count: 0, price: 70, image: IMGOFPRODUCT.drinks },
    { title: 'CheeseBurger', count: 0, price: 90, image: IMGOFPRODUCT.food },
    { title: 'Tea', count: 0, price: 50, image: IMGOFPRODUCT.drinks },
    { title: 'Fries', count: 0, price: 45, image: IMGOFPRODUCT.food },
    { title: 'Coca-Cola', count: 0, price: 40, image: IMGOFPRODUCT.drinks },
  ]);
  const [orderList, setOrderList] = useState<IProducts[]>([]);
  const [totalPrice, setTotalPrice] = useState<number>(0);

  const getTotalPrice = (products: IProducts[]) => {
    setTotalPrice(products.reduce((acc, item) => {
      if (item.count > 0) acc += item.price * item.count;

      return acc;
    }, 0));
  };

  const calcProducts = (operation: string, nameOfProduct: string) => {
    const indexOfProducts = products.findIndex(({ title }) => title === nameOfProduct);

    const newProducts = [...products];
    const newProduct = { ...newProducts[indexOfProducts] };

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
    getTotalPrice(newProducts);
    setOrderList(newListOfProducts);
  };

  return (
    <div className={'container'}>
      <OrderBlocks
        orderList={orderList}
        calcProducts={calcProducts}
        totalPrice={totalPrice}
      />
      <ProductBlocks
        calcProducts={calcProducts}
        products={products}
      />
    </div>
  );
};

export default ProductShopPage;