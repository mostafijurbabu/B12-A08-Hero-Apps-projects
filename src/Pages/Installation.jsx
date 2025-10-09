import React, { useState, useEffect, useMemo } from "react";
import AppsCard from "../Components/AppsCard";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import iconImage from "../assets/icon-downloads.png";
import iraImage from "../assets/icon-ratings.png";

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
      result.sort((a, b) => Number(b.downloads) - Number(a.downloads));
    } else if (sort === "low-high") {
      result.sort((a, b) => Number(a.downloads) - Number(b.downloads));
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
    <div className="max-w-screen-xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Your Installed Apps
        </h1>
        <p className="text-sm sm:text-base text-gray-500">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-lg sm:text-xl font-semibold">
            {sortedApps.length} Apps Found
          </h2>
        </div>
        <div className="flex justify-end mb-4">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sort by downloads</option>
            <option value="high-low">High → Low</option>
            <option value="low-high">Low → High</option>
          </select>
        </div>
      </div>
      {sortedApps.length === 0 ? (
        <p className="text-gray-500 text-center">No apps installed yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {sortedApps.map((app) => (
            <div
              key={app.id}
              className="card bg-base-100 shadow-md border rounded-lg flex flex-col sm:flex-row overflow-hidden"
            >
              <figure>
                <img
                  className="flex justify-center items-center p-2 sm:p-4 sm:w-40"
                  src={app.image}
                  alt={app.name}
                />
              </figure>
              <div className="card-body flex-1 p-4">
                <h3 className="card-title text-lg sm:text-xl font-semibold">
                  {app.title}
                </h3>
                <p className="text-gray-500 text-sm sm:text-base">
                  {app.category}
                </p>
                <p className="text-sm sm:text-base flex items-center gap-2 mt-2">
                  <img
                    className="w-[10px] h-[10px] object-contain"
                    src={iconImage}
                    alt=""
                  />{" "}
                  Downloads: {app.downloads}
                </p>
                <p className="text-sm sm:text-base flex items-center gap-2">
                  <img className="w-[10px] h-[10px]" src={iraImage} alt="" />{" "}
                  Ratings: {app.ratingAvg}
                </p>
                <div className="card-actions justify-end">
                  <button
                    onClick={() => handleUninstall(app.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    Uninstall
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default Installation;
