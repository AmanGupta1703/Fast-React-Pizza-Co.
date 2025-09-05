import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { formatCurrency } from "../../utils/helper";
import {
  getCart,
  getTotalCartItemPrice,
  getTotalCartItemQuantity,
} from "./cartSlice";

function CartOverview() {
  const cart = useSelector(getCart);
  const totalCartItemQuantity = useSelector(getTotalCartItemQuantity);
  const totalCartItemPrice = useSelector(getTotalCartItemPrice);

  if (!cart.length) return null;

  return (
    <footer className="flex items-center justify-between bg-stone-800 px-3 py-4 text-stone-200 uppercase md:px-4">
      <p className="space-x-3 md:space-x-5">
        <span>{totalCartItemQuantity} Pizza(s)</span>
        <span>{formatCurrency(totalCartItemPrice)}</span>
      </p>
      <Link to="/cart">Open Cart &rarr;</Link>
    </footer>
  );
}

export default CartOverview;
