import { useDispatch } from "react-redux";

import { Button } from "../../ui";
import { decreaseItemQuantity, increaseItemQuantity } from "./cartSlice";

function UpdateCartQuantity({ quantity, pizzaId }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center space-x-3 md:space-x-5">
      <Button
        type="round"
        onClick={() => dispatch(decreaseItemQuantity(pizzaId))}
      >
        -
      </Button>
      <span className="text-sm font-semibold">{quantity}</span>
      <Button
        onClick={() => dispatch(increaseItemQuantity(pizzaId))}
        type="round"
      >
        +
      </Button>
    </div>
  );
}

export default UpdateCartQuantity;
