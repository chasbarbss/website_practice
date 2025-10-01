import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <main>
        <h1> Sorry, we couln't find the page you're looking for.</h1>
        <Link to="/" className="btn btn-secondary">
          GO BACK HOME
        </Link>
      </main>
    );
  }
  return <main></main>;
};

export default Error;
