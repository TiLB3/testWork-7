interface Props {
  totalPrice: number;
}

const TotalPrice: React.FC<Props> = ({ totalPrice }) => {
  return (
    <div className={'total-price'}>
      <hr />
      <span>Total price: {totalPrice}</span>
    </div>
  );
};

export default TotalPrice;