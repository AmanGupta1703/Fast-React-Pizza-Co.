import { Link } from "react-router-dom";

// type: "primary" | "small" | "round" | "secondary"
function Button({
  type,
  buttonType = "button",
  to,
  disabled,
  onClick,
  children,
}) {
  const base =
    "inline-block cursor-pointer rounded-full bg-yellow-400 font-bold uppercase transition-all duration-300 hover:bg-yellow-300 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:outline-none focus:bg-yellow-300";

  const buttonClassname = {
    primary: `${base} px-4 py-3 text-sm md:px-6 md:py-4`,
    small: `${base} py-2 px-3 text-xs md:py-2.5 md:px-3.5`,
    round: `${base} px-2.5 py-1 text-sm md:py-1.5 md:px-3`,
    secondary:
      "cursor-pointer rounded-full border-2 border-stone-300 px-4 py-2 font-medium text-stone-400 uppercase transition-all duration-300 disabled:cursor-not-allowed hover:bg-stone-300 hover:text-stone-700 focus:bg-stone-300 focus:text-stone-700 focus:ring-2 focus:ring-stone-300 focus:ring-offset-2 focus:outline-none md:px-5 md:py-3",
  };

  if (to) {
    return (
      <Link to={to} type={buttonType} className={buttonClassname[type]}>
        {children}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        onClick={onClick}
        type={buttonType}
        className={buttonClassname[type]}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      disabled={disabled}
      type={buttonType}
      className={buttonClassname[type]}
    >
      {children}
    </button>
  );
}

export default Button;
