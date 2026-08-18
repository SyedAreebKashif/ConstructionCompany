import React from "react";
import aboutUs from "../assets/images/aboutUs.jpg";
const AboutUs = () => {
  return (
    <div className="flex h-screen bg-[#020617]">
      <div className="h-screen w-1/2">
        <h1 className=" mt-10 text-3xl underline font-bold flex justify-center">
          About Us
        </h1>
        <p className="px-5 mt-10 ">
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

      <div className=" w-1/2 ">
        <img src={aboutUs} alt="AboutUs" className="h-screen object-cover" />
      </div>
    </div>
  );
};

export default AboutUs;
