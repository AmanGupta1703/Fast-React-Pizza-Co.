const API_URL = "https://react-fast-pizza-api.jonas.io/api";

export async function getMenu() {
  try {
    const res = await fetch(`${API_URL}/menu`);

    if (!res.ok) {
      throw new Error("Failed to fetch the menu. Please try again later.");
    }

    const { data } = await res.json();
    return data;
  } catch (error) {
    console.log("apiRestaurant :: getMenu :: error", error);
    throw error;
  }
}

export async function getOrder(orderId) {
  try {
    const res = await fetch(`${API_URL}/order/${orderId}`);

    if (!res.ok) {
      throw new Error(
        `Failed to fetch the order with ID ${orderId}. Please try again later.`,
      );
    }

    const { data } = await res.json();
    return data;
  } catch (error) {
    console.log(`apiRestaurant :: getOrder: ${orderId} :: error`, error);
    throw error;
  }
}

export async function createOrder(newOrder) {
  try {
    const res = await fetch(`${API_URL}/order`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(newOrder),
    });

    if (!res.ok) {
      throw new Error("Failed to create new order");
    }

    const { data } = await res.json();
    return data;
  } catch (error) {
    console.log("apiRestaurant :: createOrder :: error", error);
  }
}

export async function updateOrder(orderId, updatedOrder) {
  try {
    const res = await fetch(`${API_URL}/order/${orderId}`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "PATCH",
      body: JSON.stringify(updatedOrder),
    });

    if (!res.ok) {
      throw new Error(`Failed to update order ${orderId}`);
    }
  } catch (error) {
    console.log("apiRestaurant :: updateOrder :: error", error);
    throw Error;
  }
}
