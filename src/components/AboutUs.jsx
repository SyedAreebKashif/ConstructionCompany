import React from "react";
import aboutUs from "../assets/images/aboutUs.jpg";
const AboutUs = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#020617] md:flex-row">
      <div className="flex w-full flex-col md:w-1/2">
        <h1 className=" mt-8 text-3xl underline font-bold underline sm:mt-10 flex justify-center">
          About Us
        </h1>
        <p className="mt-8 px-6 pb-10 text-sm leading-7 sm:px-10 sm:text-base md:mt-10 ">
          We are a trusted construction company dedicated to delivering
          high-quality construction solutions with professionalism, reliability,
          and attention to detail. From residential projects to commercial
          developments, we focus on turning ideas into strong, functional, and
          beautiful spaces. Our experienced team works closely with clients
          throughout every stage of the project, ensuring quality workmanship,
          timely completion, and transparent communication. We believe every
          project deserves the right combination of quality materials, skilled
          craftsmanship, and modern construction practices. We don't just build
          structures — we build lasting spaces and lasting relationships.
        </p>
      </div>

      <div className="h-72 w-full sm:h-96 md:h-auto md:w-1/2">
        <img
          src={aboutUs}
          alt="AboutUs"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};

export default AboutUs;
