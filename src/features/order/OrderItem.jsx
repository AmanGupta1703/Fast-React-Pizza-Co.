import { formatCurrency } from "../../utils/helper";

function OrderItem({ isIngredientsLoading, ingredients, ...props }) {
  const { name, quantity, totalPrice } = props;

  return (
    <li className="py-2 text-sm">
      <div className="flex items-center justify-between space-y-1">
        <span>
          <span className="font-bold">{quantity}&times; </span>
          {name}
        </span>
        <span className="font-bold">{formatCurrency(totalPrice)}</span>
      </div>
      <p className="text-stone-500 capitalize italic">
        {isIngredientsLoading ? "Loading..." : ingredients.join(", ")}
      </p>
    </li>
  );
}

export default OrderItem;
