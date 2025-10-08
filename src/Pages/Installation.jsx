import React, { useState, useEffect } from "react";
import AppsCard from "../Components/AppsCard";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [allApps, setAllApps] = useState([]);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await fetch(`${process.env.PUBLIC_URL}/AppsData.json`);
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
      <h1 className="text-3xl font-bold mb-6">My Installed Apps</h1>

      {installedApps.length === 0 ? (
        <p className="text-gray-500">No apps installed yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {installedApps.map((app) => (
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
