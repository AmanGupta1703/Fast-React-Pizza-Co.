import { useNavigate, useRouteError } from "react-router-dom";

import { LinkButton } from "./";

function Error() {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div className="space-y-3 px-3 py-4 text-center md:space-x-5 md:py-10">
      <p>Something went wrong 😢</p>
      <p className="text-sm md:text-base">{error?.message}</p>
      <LinkButton onClick={() => navigate(-1)}>&larr; Go Back</LinkButton>
    </div>
  );
}

export default Error;
