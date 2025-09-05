import { useDispatch, useSelector } from "react-redux";

import { UpdateCartQuantity } from "..";
import { Button } from "../../ui";
import { formatCurrency } from "../../utils/helper";
import {
  addItem,
  deleteItem,
  getTotalItemQuantityById,
} from "../cart/cartSlice";

function MenuItem({ ...props }) {
  const { id, name, unitPrice, imageUrl, ingredients, soldOut } = props;

  const dispatch = useDispatch();
  const totalCartItemQuantity = useSelector(getTotalItemQuantityById(id));

  function onAddItem() {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice * 1,
    };

    dispatch(addItem(newItem));
  }

  return (
    <li className="flex gap-4 py-2">
      <img
        src={imageUrl}
        alt={name}
        className={`h-24 ${soldOut ? "opacity-50 grayscale" : ""}`}
      />

      <div className="flex grow flex-col pt-0.5">
        <h2 className="font-medium">{name}</h2>
        <span className="text-sm text-stone-500 capitalize italic">
          {ingredients.join(", ")}
        </span>

        <div className="mt-auto flex items-center justify-between">
          {!soldOut && (
            <span className="text-sm">{formatCurrency(unitPrice)}</span>
          )}
          {soldOut && (
            <span className="text-sm font-medium text-stone-500 uppercase">
              Sold out
            </span>
          )}

          {!soldOut && (
            <div className="flex items-center space-x-3 md:space-x-5">
              {totalCartItemQuantity === 0 && (
                <Button onClick={onAddItem} type="small">
                  Add to cart
                </Button>
              )}

              {totalCartItemQuantity >= 1 && (
                <>
                  <UpdateCartQuantity
                    quantity={totalCartItemQuantity}
                    pizzaId={id}
                  />
                  <Button onClick={() => dispatch(deleteItem(id))} type="small">
                    Delete
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
