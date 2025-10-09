import React from "react";
import { Link } from "react-router-dom";
import iconImage from "../assets/icon-downloads.png";
import iraImage from "../assets/icon-ratings.png";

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
            <div className="badge bg-slate-100 rounded-xl p-4">
              <img className="w-[15px] h-[15px]" src={iconImage} alt="" />{" "}
              {downloads}
            </div>
            <div className="badge bg-slate-100 rounded-xl p-4">
              <img className="w-[15px] h-[15px]" src={iraImage} alt="" />{" "}
              {ratingAvg}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AppsCard;
