import React from "react";
import { useLoaderData } from "react-router-dom";

const AppsDetails = () => {
  const app = useLoaderData();
  return (
    <div className="max-w-screen-md mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold mb-4">{app.title}</h1>
      <img
        src={app.image}
        alt={app.title}
        className="w-full h-64 object-contain mb-4"
      />
      <p>
        <strong>Downloads:</strong> {app.downloads}
      </p>
      <p>
        <strong>Average Rating:</strong> {app.ratingAvg}
      </p>
      <p className="mt-4">{app.description}</p>
    </div>
  );
};

export default AppsDetails;
