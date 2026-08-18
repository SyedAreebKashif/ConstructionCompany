import React from "react";

const Services = () => {
  const services = [
    {
      title: "Residential Construction",
      description:
        "We build high-quality homes, villas, and residential buildings designed for comfort and durability.",
    },
    {
      title: "Commercial Construction",
      description:
        "We provide reliable construction solutions for offices, shops, plazas, warehouses, and commercial buildings.",
    },
    {
      title: "Renovation & Remodeling",
      description:
        "We transform existing spaces through professional renovation and remodeling services.",
    },
    {
      title: "Structural Work",
      description:
        "From foundations to columns, beams, and walls, we handle strong and reliable structural construction.",
    },
    {
      title: "Interior Finishing",
      description:
        "We provide professional flooring, painting, ceiling, tiling, doors, and interior finishing services.",
    },
    {
      title: "Project Management",
      description:
        "We manage construction projects from planning to completion, ensuring quality, efficiency, and timely delivery.",
    },
  ];
  return (
    <div className="h-screen w-screen bg-[#020617]">
      <h1 className="mt-5 flex justify-center text-3xl font-bold underline">
        Our Services
      </h1>

      <br />

      <p className="flex justify-center px-20 font-extralight text-gray-300">
        We provide complete construction solutions tailored to meet your
        residential and commercial needs.
      </p>

      <div className="mt-10 flex gap-5 px-10">
        {services.map((service, index) => (
          <div key={index} className="h-auto w-auto flex-wrap border-2 p-4">
            <h2 className="text-xl font-bold text-white">{service.title}</h2>

            <p className="text-gray-300">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
