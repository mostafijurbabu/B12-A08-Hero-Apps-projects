import React from "react";
import { useRouteError } from "react-router";
import erImage from "../assets/error-404.png";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <div className="text-center mt-10">
      <img src={erImage} alt="Error" className="w-80 mx-auto" />
      <h1 className="text-3xl font-bold mt-4 text-red-600">
        Oops! Something went wrong.
      </h1>
      <p className="mt-2 text-gray-500">{error.statusText || error.message}</p>
    </div>
  );
};

export default ErrorPage;
