import OrderBlock from './Orderblock/Order-block.tsx';
import TotalPrice from '../TotalPrice/TotalPrice.tsx';
import type { IProducts } from '../../types';

interface Props {
  orderList: IProducts[];
  calcProducts: (operation: string, nameOfProduct: string) => void;
  totalPrice: number;
}

const OrderBlocks: React.FC<Props> = ({ orderList, calcProducts, totalPrice }) => {
  return (
    <div className={'order-blocks'}>
      <h2 className={'main-title'}>Order Details</h2>
      {orderList.length > 0
        ?
        <>
          {orderList.map((item, index) => (
            <OrderBlock
              key={Date.now() * index}
              count={item.count}
              title={item.title}
              price={item.price}
              deleteProduct={() => calcProducts('-', item.title)}
            />
          ))}
          <TotalPrice totalPrice={totalPrice} />
        </>
        :
        <h2 className={'main-title'}>Orders is empty.Please add some items!!!</h2>
      }


    </div>
  );
};

export default OrderBlocks;