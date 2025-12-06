import type { MouseEventHandler } from 'react';

interface Props {
  title: string,
  count: number,
  price: number,
  deleteProduct: MouseEventHandler,
}

const OrderBlock: React.FC<Props> = ({ title, price, count, deleteProduct }) => {
  return (
    <div className={'order-block'}>
      <span className={'order-name'}>{title}</span>
      <span className={'order-quantity'}>x{count}</span>
      <span className={'order-price'}>{price} KGS</span>
      <button
        type={'button'}
        className={'btn-delete'}
        onClick={deleteProduct}
      >Delete
      </button>
    </div>
  );
};

export default OrderBlock;