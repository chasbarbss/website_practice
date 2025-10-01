import { useRouteError } from "react-router-dom";

const ErrorElement = () => {
  const error = useRouteError();
  console.log();

  return (
    <h2>{error instanceof Error ? error.message : "Something went wrong"}</h2>
  );
};

export default ErrorElement;
