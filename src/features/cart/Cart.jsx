import { useDispatch, useSelector } from "react-redux";

import { Button, LinkButton } from "../../ui";
import { getUsername } from "../user/userSlice";
import CartItem from "./CartItem";
import { clearCart, getCart } from "./cartSlice";

const fakeCart = [
  {
    pizzaId: 12,
    name: "Mediterranean",
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: "Vegetale",
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: "Spinach and Mushroom",
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
];

function Cart() {
  const cart = useSelector(getCart);
  const username = useSelector(getUsername);
  const dispatch = useDispatch();

  if (!cart.length) {
    return (
      <div className="px-3 py-4">
        <LinkButton to="/menu">&larr; Back to menu</LinkButton>
        <p className="mt-2 text-sm lg:text-base">
          Looks like you haven’t added anything yet. Go ahead, treat yourself!
        </p>
      </div>
    );
  }

  return (
    <div className="px-3 py-4">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>
      <h2 className="mt-6 text-xl font-medium">Your cart, {username}</h2>

      <ul className="divide-y divide-stone-200 border-b border-stone-200">
        {cart.map((item) => (
          <CartItem key={item.pizzaId} {...item} />
        ))}
      </ul>

      <div className="mt-6 flex items-center space-x-4 md:space-x-5">
        <Button type="primary" to="/order/new">
          Order Pizza(s)
        </Button>

        <Button onClick={() => dispatch(clearCart())} type="secondary">
          Clear Cart
        </Button>
      </div>
    </div>
  );
}

export default Cart;
