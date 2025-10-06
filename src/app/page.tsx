import React from "react";
import Image from "next/image";

const Business: React.FC = () => {
  return (
    <main className="min-h-screen bg-gradient-to-r from-gray-100 via-blue-50 to-gray-200 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-8">
        Business & Innovation
      </h1>

      <p className="text-center text-gray-700 mb-10">
        Explore the world of entrepreneurship, startups, and innovative ideas
        that shape the future of business.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image src="/b1.jpg" alt="Startup" width={400} height={250} className="w-full h-60 object-cover" />
          <h2 className="p-4 text-lg font-semibold text-blue-700">Startup Growth</h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image src="/b2.jpg" alt="Teamwork" width={400} height={250} className="w-full h-60 object-cover" />
          <h2 className="p-4 text-lg font-semibold text-blue-700">Teamwork & Strategy</h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image src="/b3.jpg" alt="Finance" width={400} height={250} className="w-full h-60 object-cover" />
          <h2 className="p-4 text-lg font-semibold text-blue-700">Financial Planning</h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image src="/b4.jpg" alt="Global Trade" width={400} height={250} className="w-full h-60 object-cover" />
          <h2 className="p-4 text-lg font-semibold text-blue-700">Global Trade</h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image src="/b5.jpg" alt="Innovation" width={400} height={250} className="w-full h-60 object-cover" />
          <h2 className="p-4 text-lg font-semibold text-blue-700">Innovation Hub</h2>
        </div>
      </div>
    </main>
  );
};

export default Business;
