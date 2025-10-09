import React from "react";
import { Link, useLoaderData } from "react-router-dom";
import AppsCard from "../Components/AppsCard";

const Home = () => {
  const apps = useLoaderData();
  return (
    <div>
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold">Trending Apps</h1>
        <p className="mt-2">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <ul className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        {apps.slice(0, 8).map((app) => (
          <AppsCard key={app.id} app={app} />
        ))}
      </ul>
      <div className="flex justify-center items-center">
        <Link
          to="/apps"
          className="btn btn-primary px-8 py-2 mt-10 flex items-center mb-10"
        >
          Show All
        </Link>
      </div>
    </div>
  );
};

export default Home;
