import React from "react";
import constructionHero from "../assets/images/constructionHero.jpg";
const Home = () => {
  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row">
      <div className="flex w-full flex-col justify-center bg-[#020617] px-6 py-16 text-white sm:px-10 md:w-1/2 md:px-10 lg:px-20">
        <p className=" text-orange-500 font-semibold">BUILDING THE FUTURE</p>
        <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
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
      <div className="h-72 w-full sm:h-96 md:h-auto md:w-1/2">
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
