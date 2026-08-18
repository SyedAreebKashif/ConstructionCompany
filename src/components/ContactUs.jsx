import React from "react";

const ContactUs = () => {
  return (
    <div className="min-h-screen w-screen bg-[#020617] px-10 py-10 text-white">
      <h1 className="mb-4 text-center text-3xl font-bold underline">
        Contact Us
      </h1>

      <p className="mx-auto mb-10 max-w-2xl text-center font-extralight text-gray-300">
        Have a construction project in mind? Get in touch with us and let’s
        discuss how we can turn your ideas into reality.
      </p>

      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div className="rounded-lg border border-gray-700 p-8">
          <h2 className="mb-6 text-2xl font-bold">Get In Touch</h2>

          <div className="space-y-5 text-gray-300">
            <div>
              <h3 className="font-semibold text-white">Address</h3>
              <p>Sabzazar Metro Station, Multan, Pakistan</p>
            </div>

            <div>
              <h3 className="font-semibold text-white">Phone</h3>
              <p>+92 300-8630640</p>
            </div>

            <div>
              <h3 className="font-semibold text-white">Email</h3>
              <p>info@buildpro.com</p>
            </div>

            <div>
              <h3 className="font-semibold text-white">Working Hours</h3>
              <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-700 p-8">
          <h2 className="mb-6 text-2xl font-bold">Send Us a Message</h2>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded border border-gray-700 bg-transparent p-3 outline-none focus:border-gray-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded border border-gray-700 bg-transparent p-3 outline-none focus:border-gray-400"
            />

            <input
              type="text"
              placeholder="Project Type"
              className="w-full rounded border border-gray-700 bg-transparent p-3 outline-none focus:border-gray-400"
            />

            <textarea
              rows="5"
              placeholder="Tell us about your project..."
              className="w-full rounded border border-gray-700 bg-transparent p-3 outline-none focus:border-gray-400"
            />

            <button
              type="submit"
              className="w-full rounded bg-white px-6 py-3 font-semibold text-[#020617] transition hover:bg-gray-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
