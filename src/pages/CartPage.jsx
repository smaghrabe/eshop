import { userCart } from "../store";

function CartPage() {
  const { value: cartProducts } = userCart();
  return (
    <div>
      <h1>CartPage</h1>
      <div className="flex flex-wrap w-full">
        {cartProducts.map((el) => (
          <button className="btn btn-primary">
            <img src={el.image} alt="" />
            <p>{el.title}</p>
            <p>{el.price}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default CartPage;
