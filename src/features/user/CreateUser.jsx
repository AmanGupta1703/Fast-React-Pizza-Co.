import { useState } from "react";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Button } from "../../ui";
import { updateUsername } from "./userSlice";

function CreateUser() {
  const [username, setUsername] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!username) return;
    dispatch(updateUsername(username));
    navigate("/menu");
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-4 text-sm text-stone-600 md:text-base">
        👋 Welcome! Please start by telling us your name:
      </p>
      <input
        type="text"
        name="customer"
        placeholder="Your full name"
        className="input w-72"
        value={username}
        onChange={(ev) => setUsername(ev.target.value)}
      />
      <div className="mt-6">
        <Button type="primary" buttonType="submit">
          Start Ordering
        </Button>
      </div>
    </form>
  );
}

export default CreateUser;
