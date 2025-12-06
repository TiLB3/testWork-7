import type { MouseEventHandler } from 'react';

interface Props {
  image?: string;
  title: string;
  price: number;
  addProduct: MouseEventHandler;
}

const ProductBlock: React.FC<Props> = ({ image, title, price, addProduct }) => {
  return (
    <div className={'product-block'} onClick={addProduct}>
      <img
        src={image}
        alt=""
      />
      <div className={'product-block-info'}>
        <h3 className={'product-block-title'}>{title}</h3>
        <p className={'product-block-description'}>Price: {price} KGS</p>
      </div>
    </div>
  );
};

export default ProductBlock;