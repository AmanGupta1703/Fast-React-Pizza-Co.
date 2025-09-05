import { useState } from "react";

import { useNavigate } from "react-router-dom";

function SearchOrder() {
  const [orderId, setOrderId] = useState("");

  const navigate = useNavigate();

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!orderId) return;
    navigate(`/order/${orderId}`);
    setOrderId("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search order #"
        className="w-24 rounded-full bg-yellow-100 px-4 py-2 text-sm transition-all duration-300 placeholder:text-stone-400 focus:ring focus:ring-yellow-200/50 focus:outline-none sm:w-64 sm:focus:w-72"
        aria-label="Search order by number"
        role="searchbox"
        value={orderId}
        onChange={(ev) => setOrderId(ev.target.value)}
      />
    </form>
  );
}

export default SearchOrder;
