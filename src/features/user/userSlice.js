import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getAddress } from "../../services/apiGeocoding";
import { getPosition } from "../../utils/helper";

export const fetchAddress = createAsyncThunk(
  "user/fetchAddress",
  async function () {
    const userPosition = await getPosition();

    const position = {
      latitude: userPosition.coords.latitude,
      longitude: userPosition.coords.longitude,
    };

    const addressObj = await getAddress(
      userPosition.latitude,
      userPosition.longitude,
    );

    const address = `${addressObj?.locality}, ${addressObj?.city} ${addressObj?.postcode}, ${addressObj?.countryName}`;

    return { address, position };
  },
);

const initialState = {
  username: "",
  address: "",
  position: {},
  status: "idle",
  error: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUsername(state, action) {
      state.username = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(fetchAddress.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.status = "idle";
        state.address = action.payload.address;
        state.position = action.payload.position;
      })
      .addCase(fetchAddress.rejected, (state) => {
        state.status = "error";
        state.error =
          "There was a problem getting your address. Make sure to fill this field!";
      }),
});

export const { updateUsername } = userSlice.actions;
export default userSlice.reducer;

export const getUsername = (store) => store.user.username;
