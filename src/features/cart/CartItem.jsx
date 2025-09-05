import { Button } from "../../ui";
import { formatCurrency } from "../../utils/helper";
import UpdateCartQuantity from "./UpdateCartQuantity";

function CartItem({ ...props }) {
  const { pizzaId, name, quantity, unitPrice, totalPrice } = props;

  return (
    <li className="flex flex-col py-3 md:flex-row md:items-center md:justify-between">
      <span className="text-sm md:text-base">
        {quantity} &times; {name}
      </span>

      <div className="flex items-center justify-between md:space-x-5">
        <span className="text-sm font-medium">{formatCurrency(unitPrice)}</span>
        <UpdateCartQuantity quantity={quantity} pizzaId={pizzaId} />
        <Button type="small">Delete</Button>
      </div>
    </li>
  );
}

export default CartItem;
