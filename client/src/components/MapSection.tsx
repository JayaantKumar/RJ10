import React from "react";

const MapSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-neutral mb-4">Visit Our Location</h2>
          <p className="text-lg text-gray-600">
            We're located in Raipur. Use the map below to reach us easily.
          </p>
        </div>
        <div className="rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3718.3877071028705!2d81.56708587526282!3d21.25611538045077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjHCsDE1JzIyLjAiTiA4McKwMzQnMTAuOCJF!5e0!3m2!1sen!2sin!4v1753203688138!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
