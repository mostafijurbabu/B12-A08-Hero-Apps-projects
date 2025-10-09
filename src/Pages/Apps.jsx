import React, { useState, useMemo, useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import AppsCard from "../Components/AppsCard";
import errImage from "../assets/App-Error.png";

const Apps = () => {
  const apps = useLoaderData();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    setSearchLoading(true);
    const t = setTimeout(() => setSearchLoading(false), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  const filteredApps = useMemo(() => {
    if (!apps) return [];
    return apps.filter((app) =>
      app.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [apps, searchTerm]);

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

        <div className="flex gap-3 items-center w-full md:w-1/4">
          <input
            type="text"
            placeholder="Search apps..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      {searchLoading ? (
        <p className="text-center">Searching...</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filteredApps.length > 0 ? (
            filteredApps.map((app) => <AppsCard key={app.id} app={app} />)
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              <img src={errImage} alt="" />
              No apps found.
            </p>
          )}
        </ul>
      )}
    </div>
  );
};

export default Apps;
