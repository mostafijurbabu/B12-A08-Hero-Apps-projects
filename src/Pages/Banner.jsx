import React from "react";
import googImage from "../assets/goog.png";
import apsImage from "../assets/aps.png";
import heroImage from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="bg-slate-100  text-center px-4 md:px-10 lg:px-20">
      <h1 className="text-3xl md:text-5xl font-bold pt-10 md:pt-16 leading-snug">
        We Build <br />
        <span className="text-blue-600">Productive</span> Apps
      </h1>
      <p className="mt-4 text-sm md:text-base text-gray-600">
        At HERO.IO , we craft innovative apps designed to make everyday life
        simpler, smarter, and more exciting. <br /> Our goal is to turn your
        ideas into digital experiences that truly make an impact.
      </p>
      <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-3">
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="btn flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          <img className="w-[20px] h-[20px]" src={googImage} alt="" /> Google
          Play
        </a>
        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-900"
        >
          {" "}
          <img className="w-[20px] h-[20px]" src={apsImage} alt="" /> App Store
        </a>
      </div>
      <div className="mx-auto flex justify-center mt-10">
        <img
          className="w-full max-w-[600px] h-auto rounded-lg"
          src={heroImage}
          alt=""
        />
      </div>
      <div className="bg-blue-600 text-white py-10 mt-10">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold">
            Trusted by Millions, Built for You
          </h1>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 mt-8">
          <ul className="text-center">
            <li className="text-gray-200">Total Downloads</li>
            <li className="text-4xl md:text-5xl font-bold mt-4">29.6M</li>
            <li className="mt-2 text-sm md:text-base">
              21% more than last month
            </li>
          </ul>
          <ul className="text-center">
            <li className="text-gray-200">Total Reviews</li>
            <li className="text-4xl md:text-5xl font-bold mt-4">906K</li>
            <li className="mt-2 text-sm md:text-base">
              46% more than last month
            </li>
          </ul>
          <ul className="text-center">
            <li className="text-gray-200">Active Apps</li>
            <li className="text-4xl md:text-5xl font-bold mt-4">132+</li>
            <li className="mt-2 text-sm md:text-base">31 more will Launch</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Banner;
