import React from "react";
import googImage from "../assets/goog.png";
import apsImage from "../assets/aps.png";
import heroImage from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="bg-slate-100  text-center">
      <h1 className="text-5xl font-bold pt-15">
        We Build <br />
        <span className="text-blue-600">Productive</span> Apps
      </h1>
      <p className="mt-4">
        At HERO.IO , we craft innovative apps designed to make everyday life
        simpler, smarter, and more exciting. <br /> Our goal is to turn your
        ideas into digital experiences that truly make an impact.
      </p>
      <div className="mt-10">
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          <img className="w-[20px] h-[20px]" src={googImage} alt="" /> Google
          Play
        </a>
        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn ml-2"
        >
          {" "}
          <img className="w-[20px] h-[20px]" src={apsImage} alt="" /> App Store
        </a>
      </div>
      <div className="mx-auto flex justify-center mt-10">
        <img src={heroImage} alt="" />
      </div>
      <div className="h-[410px] bg-blue-600 text-white p-20">
        <div>
          <h1 className="text-4xl font-bold">
            Trusted by Millions, Built for You
          </h1>
        </div>
        <div className="flex justify-center gap-25 mt-8">
          <ul>
            <li>Total Downloads</li>
            <li className="text-5xl font-bold mt-4">29.6M</li>
            <li className="mt-4">21% more than last month</li>
          </ul>
          <ul>
            <li>Total Reviews</li>
            <li className="text-5xl font-bold mt-4">906K</li>
            <li className="mt-4">46% more than last month</li>
          </ul>
          <ul>
            <li>Active Apps</li>
            <li className="text-5xl font-bold mt-4">132+</li>
            <li className="mt-4">31 more will Launch</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Banner;
