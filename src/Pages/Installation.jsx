import React, { useState, useEffect, useMemo } from "react";
import AppsCard from "../Components/AppsCard";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [allApps, setAllApps] = useState([]);
  const [sort, setSort] = useState("");

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await fetch("/AppsData.json");
        const data = await res.json();
        setAllApps(data);

        const installedIds = JSON.parse(
          localStorage.getItem("installedApps") || "[]"
        );
        const filtered = data.filter((app) => installedIds.includes(app.id));
        setInstalledApps(filtered);
      } catch (err) {
        console.error("Error loading apps:", err);
        toast.error("Failed to load apps!");
      }
    };

    fetchApps();
  }, []);

  const sortedApps = useMemo(() => {
    let result = [...installedApps];
    if (sort === "high-low") {
      result.sort((a, b) => b.downloads - a.downloads);
    } else if (sort === "low-high") {
      result.sort((a, b) => a.downloads - b.downloads);
    }
    return result;
  }, [installedApps, sort]);

  const handleUninstall = (id) => {
    const updatedInstalled = installedApps.filter((app) => app.id !== id);
    setInstalledApps(updatedInstalled);

    const installedIds = JSON.parse(
      localStorage.getItem("installedApps") || "[]"
    );
    const updatedIds = installedIds.filter((appId) => appId !== id);
    localStorage.setItem("installedApps", JSON.stringify(updatedIds));

    toast.info("App uninstalled successfully!");
  };

  return (
    <div className="max-w-screen-xl mx-auto mt-10 p-4">
      <div>
        <h1 className="text-2xl font-bold mb-2 text-center">
          Your Installed Apps
        </h1>
        <p className="text-center text-sm text-gray-500 pb-2">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-end mb-4">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Sort by downloads</option>
          <option value="high-low">High → Low</option>
          <option value="low-high">Low → High</option>
        </select>
      </div>
      <div className="mb-4">
        <h2 className="text-lg font-semibold">
          {sortedApps.length} Apps Found
        </h2>
      </div>
      {sortedApps.length === 0 ? (
        <p className="text-gray-500">No apps installed yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedApps.map((app) => (
            <div key={app.id} className="relative">
              <AppsCard app={app} />
              <button
                onClick={() => handleUninstall(app.id)}
                className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default Installation;
