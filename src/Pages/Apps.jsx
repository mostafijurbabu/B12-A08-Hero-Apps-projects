import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";
import AppsCard from "../Components/AppsCard";

const Apps = () => {
  const apps = useLoaderData();
  const [searchTerm, setSearchTerm] = useState("");
  const filteredApps = apps.filter((app) =>
    app.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold">Our All Applications</h1>
        <p className="mt-2">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mt-8 mb-6 gap-4">
        <p className="text-lg font-semibold">
          {filteredApps.length} Apps Found
        </p>

        <input
          type="text"
          placeholder="Search apps..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {filteredApps.length > 0 ? (
          filteredApps.map((app) => <AppsCard key={app.id} app={app} />)
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No apps found.
          </p>
        )}
      </ul>
    </div>
  );
};

export default Apps;
