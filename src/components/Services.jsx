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
    <div className="min-h-screen w-full bg-[#020617] px-4 py-8 sm:px-6 md:px-10">
      <h1 className="flex justify-center text-2xl font-bold underline sm:text-3xl">
        Our Services
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-extralight leading-6 text-gray-300 sm:text-base">
        We provide complete construction solutions tailored to meet your
        residential and commercial needs.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div key={index} className="rounded-lg border-2 border-gray-700 p-5">
            <h2 className="text-xl font-bold text-white">{service.title}</h2>

            <p className="mt-3 text-gray-300">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
