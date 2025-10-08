import React from "react";
import { Link } from "react-router-dom";

const AppsCard = ({ app }) => {
  const { id, image, title, downloads, ratingAvg } = app;
  return (
    <Link to={`/apps/${id}`}>
      <div className="card bg-base-100 w-full shadow-xl rounded-lg overflow-hidden hover:scale-105 transition ease-in-out">
        <figure>
          <img
            className="h-48 w-full object-contain p-5"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="">{title}</h2>
          <div className="card-actions flex justify-between">
            <div className="badge bg-slate-100 rounded-xl p-4">{downloads}</div>
            <div className="badge bg-slate-100 rounded-xl p-4">{ratingAvg}</div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AppsCard;
