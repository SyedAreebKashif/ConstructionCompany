import React from "react";
import constructionHero from "../assets/images/constructionHero.jpg";
const Home = () => {
  return (
    <div className="flex h-screen w-screen">
      <div className="flex w-1/2 flex-col justify-center bg-[#020617] px-20 text-white">
        <p className=" text-orange-500 font-semibold">BUILDING THE FUTURE</p>
        <h1 className="text-6xl font-bold">
          We Build Your
          <br />
          Dreams
        </h1>
        <p className="mt-6 text-gray-300">
          We provide high-quality construction services with excellence,
          reliability, and professionalism.
        </p>
        <button className="mt-8 w-fit bg-orange-500 px-6 py-3 font-semibold hover:bg-orange-600">
          Get a Quote
        </button>
      </div>
      <div className="w-1/2">
        <img
          src={constructionHero}
          alt="Construction"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Home;
