import type { IProducts } from '../../types';
import ProductBlock from './ProductBlock/Product-Block.tsx';

interface Props {
  products: IProducts[];
  calcProducts: (operation: string, nameOfProduct: string) => void;
}

const ProductBlocks: React.FC<Props> = ({ products, calcProducts }) => {
  return (
    <div className={'product-blocks'}>
      {products.map((product: IProducts, index) => (
        <ProductBlock
          key={Date.now() * index}
          image={product.image}
          title={product.title}
          price={product.price}
          addProduct={() => calcProducts('+', product.title)}
        />
      ))}
    </div>
  );
};

export default ProductBlocks;