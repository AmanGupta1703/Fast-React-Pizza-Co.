import { useSelector } from "react-redux";

import { getUsername } from "./userSlice";

function Username() {
  const username = useSelector(getUsername);

  if (!username) return null;

  return (
    <span className="hidden font-medium md:block md:text-sm lg:text-base">
      {username}
    </span>
  );
}

export default Username;
