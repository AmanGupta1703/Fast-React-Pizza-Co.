import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      // action.payload => newItem
      state.cart.push(action.payload);
    },

    increaseItemQuantity(state, action) {
      // payload => id of the pizza
      const item = state.cart.find((el) => el.pizzaId === action.payload);

      item.quantity++;
      item.totalPrice = item.quantity * item.unitPrice;
    },

    decreaseItemQuantity(state, action) {
      // payload => id of the pizza
      const item = state.cart.find((el) => el.pizzaId === action.payload);

      item.quantity--;
      item.totalPrice = item.quantity * item.unitPrice;

      if (item.quantity === 0) cartSlice.caseReducers.deleteItem(state, action);
    },

    deleteItem(state, action) {
      state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
    },

    clearCart(state) {
      state.cart = [];
    },
  },
});

export const {
  addItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  deleteItem,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const getCart = (store) => store.cart.cart;

export const getTotalCartItemQuantity = (store) =>
  store.cart.cart.reduce((acc, currItem) => acc + currItem.quantity, 0);

export const getTotalCartItemPrice = (store) =>
  store.cart.cart.reduce((acc, currItem) => acc + currItem.totalPrice, 0);

export const getTotalItemQuantityById = (id) => (store) =>
  store.cart.cart.find((item) => item.pizzaId === id)?.quantity ?? 0;
