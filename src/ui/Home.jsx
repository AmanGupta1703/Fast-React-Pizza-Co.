import { useSelector } from "react-redux";

import { CreateUser } from "../features";
import { getUsername } from "../features/user/userSlice";
import { Button } from "./";

function Home() {
  const username = useSelector(getUsername);

  return (
    <section className="my-10 px-4 text-center">
      <h1 className="mb-8 text-xl font-medium md:text-3xl">
        The best pizza.
        <br />
        <span className="text-yellow-400">
          Straight out of the oven, straight to you.
        </span>
      </h1>

      {username === "" ? (
        <CreateUser />
      ) : (
        <Button type="primary" to="/menu">
          Continue ordering, {username}
        </Button>
      )}
    </section>
  );
}

export default Home;
