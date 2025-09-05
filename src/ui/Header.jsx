import { Link } from "react-router-dom";

import { SearchOrder, Username } from "../features";

function Header() {
  return (
    <header className="flex items-center justify-between bg-yellow-400 px-3 py-4 uppercase md:px-4">
      <Link
        className="tracking-widest transition-transform duration-300 hover:scale-95 hover:opacity-85 focus:scale-95 focus:opacity-85 focus:outline-none"
        to="/"
        aria-label="Go to home page"
      >
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
      <Username />
    </header>
  );
}

export default Header;
