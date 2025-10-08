import React, { useState, useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AppsDetails = () => {
  const app = useLoaderData();
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const installedApps = JSON.parse(
      localStorage.getItem("installedApps") || "[]"
    );
    setInstalled(installedApps.includes(app.id));
  }, [app.id]);

  const handleInstall = () => {
    const installedApps = JSON.parse(
      localStorage.getItem("installedApps") || "[]"
    );

    if (!installedApps.includes(app.id)) {
      installedApps.push(app.id);
      localStorage.setItem("installedApps", JSON.stringify(installedApps));
      setInstalled(true);
      toast.success(`${app.title} installed successfully!`);
    }
  };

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

      <button
        onClick={handleInstall}
        disabled={installed}
        className={`mt-6 px-6 py-2 rounded-lg text-white font-semibold ${
          installed
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {installed ? "Installed" : "Install"}
      </button>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default AppsDetails;
