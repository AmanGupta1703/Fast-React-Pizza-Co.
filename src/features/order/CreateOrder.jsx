import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";

import store from "../../store";
import { Button } from "../../ui";
import { formatCurrency } from "../../utils/helper";
import { fetchAddress, getUsername } from "../user/userSlice";
import { clearCart, getCart, getTotalCartItemPrice } from "../cart/cartSlice";
import { createOrder } from "../../services/apiRestaurant";

const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);

  const formErrors = useActionData();

  const username = useSelector(getUsername);
  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalCartItemPrice);
  const {
    address,
    position,
    status: addressStatus,
    error,
  } = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const finalCartPrice = withPriority
    ? totalCartPrice * 0.2 + totalCartPrice
    : totalCartPrice;
  const isSubmitting = navigation.state === "submitting";
  const isLoadingAddress = addressStatus === "loading";

  return (
    <section className="px-3 py-6">
      <h2 className="text-xl font-medium">Ready to order? Let's go!</h2>

      <Form method="POST" className="mt-6">
        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center">
          <label className="md:basis-40">First name</label>
          <div className="grow">
            <input
              required
              name="customer"
              type="text"
              className="input h-full w-full"
              defaultValue={username}
            />
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center">
          <label className="md:basis-40">Phone number</label>
          <div className="grow space-y-2">
            <input
              required
              name="phone"
              type="text"
              className="input h-full w-full"
            />
            {formErrors?.phone && (
              <p className="rounded-md bg-red-100 p-2 text-xs text-red-700">
                {formErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="relative mb-5 flex flex-col gap-2 md:flex-row md:items-center">
          <label className="md:basis-40">Address</label>
          <div className="grow space-y-2">
            <input
              required
              defaultValue={address}
              name="address"
              type="text"
              className="input h-full w-full"
            />

            {error && (
              <p className="rounded-md bg-red-100 p-2 text-xs text-red-700">
                {error}
              </p>
            )}
          </div>
          {address === "" && addressStatus !== "error" && (
            <span className="absolute right-[1.5px] bottom-[1.5px] md:right-[5px] md:bottom-[5px]">
              <Button onClick={() => dispatch(fetchAddress())} type="small">
                Get Address
              </Button>
            </span>
          )}
        </div>

        <div className="mb-12 flex items-center space-x-4">
          <input
            className="h-6 w-6 accent-yellow-400 transition-all duration-300 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:outline-none"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to give your order priority?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input
            type="hidden"
            name="position"
            value={
              position.latitude && position.longitude
                ? `${position.latitude},${position.longitude}`
                : ""
            }
          />
          <Button
            disabled={isSubmitting || isLoadingAddress}
            type="primary"
            buttonType="submit"
          >
            Order now for {formatCurrency(finalCartPrice)}
          </Button>
        </div>
      </Form>
    </section>
  );
}

export default CreateOrder;

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const errors = {};

  if (!isValidPhone(data.phone)) {
    errors.phone =
      "Please give us your correct phone number. We might need to contact you.";
  }

  if (Object.keys(errors).length > 0) {
    return errors;
  }

  const newOrder = {
    ...data,
    priority: data.priority === "true",
    cart: JSON.parse(data.cart),
  };
  const order = await createOrder(newOrder);

  store.dispatch(clearCart());

  return redirect(`/order/${order.id}`);
}

// T3EXIE
