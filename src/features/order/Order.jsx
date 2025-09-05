import { useEffect } from "react";

import { useFetcher, useLoaderData } from "react-router-dom";

import { getOrder, updateOrder } from "../../services/apiRestaurant";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helper";
import { OrderItem } from "../";
import { Button } from "../../ui";

function Order() {
  const order = useLoaderData();
  const fetcher = useFetcher();

  const {
    status,
    priority,
    cart,
    id,
    estimatedDelivery,
    orderPrice,
    priorityPrice,
  } = order;

  const deliveryIn = calcMinutesLeft(estimatedDelivery);
  const totalPrice = priority ? priorityPrice + orderPrice : orderPrice;

  useEffect(
    function () {
      if (fetcher.state === "idle" && !fetcher.data) {
        fetcher.load("/menu");
      }
    },
    [fetcher],
  );

  return (
    <section className="px-3 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-medium">Order #{id} status</h2>

        <div className="flex flex-wrap items-center space-x-3 md:space-x-5">
          {priority && (
            <span className="inline-block rounded-full bg-red-500 px-3 py-1 text-sm tracking-wide text-red-50 uppercase">
              Priority
            </span>
          )}
          <span className="inline-block rounded-full bg-green-500 px-3 py-1 text-sm tracking-wide text-green-50 uppercase">
            {status} order
          </span>
        </div>
      </div>

      <div className="mt-8 flex w-full flex-wrap items-center justify-between bg-stone-200 px-6 py-5 text-xs">
        <span className="text-base font-medium">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : "Order should have arrived"}
        </span>

        <span className="text-stone-500">
          (Estimated delivery: {formatDate(estimatedDelivery)})
        </span>
      </div>

      <ul className="mt-8 divide-y divide-stone-200 border-b border-stone-200">
        {cart.map((item) => (
          <OrderItem
            key={item.pizzaId}
            isIngredientsLoading={fetcher.state === "loading"}
            ingredients={
              fetcher?.data?.find((el) => el.id === item.pizzaId)
                ?.ingredients ?? []
            }
            {...item}
          />
        ))}
      </ul>

      <div className="mt-8 flex flex-col space-y-2 bg-stone-200 px-6 py-5 text-sm">
        <span>Price pizza: {formatCurrency(orderPrice)}</span>
        {priority && (
          <span>Price priority: {formatCurrency(priorityPrice)}</span>
        )}
        <span className="text-base font-bold">
          To pay on delivery: {formatCurrency(totalPrice)}
        </span>
      </div>

      {!priority && (
        <div className="mt-8 text-right">
          <fetcher.Form method="PATCH">
            <Button buttonType="submit" type="primary">
              Make priority
            </Button>
          </fetcher.Form>
        </div>
      )}
    </section>
  );
}

export default Order;

export async function loader({ params }) {
  const order = await getOrder(params.orderId);
  return order;
}

export async function action({ params }) {
  const { orderId } = params;
  const data = { priority: true };
  await updateOrder(orderId, data);
  return null;
}
