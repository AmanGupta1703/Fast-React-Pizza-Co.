import { Link } from "react-router-dom";

function LinkButton({ to, onClick, children }) {
  const base =
    "text-sm text-blue-500 transition-colors duration-300 hover:text-blue-600 focus:text-blue-600 focus:outline-none focus:underline focus:underline-offset-4";

  if (onClick) {
    return (
      <Link className={base} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <Link to={to} className={base}>
      {children}
    </Link>
  );
}

export default LinkButton;
