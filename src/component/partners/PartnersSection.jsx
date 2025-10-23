import React from "react";

const partners = [
  {
    name: "Niva Bupa Health Insurance",
    img: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Niva_Bupa_Health_Insurance_logo.png",
    alt: "Niva Bupa Health Insurance logo"
  },
  {
    name: "Aditya Birla Capital Health Insurance",
    img: "https://www.adityabirlacapital.com/healthinsurance/PublishingImages/abc-hi-logo.png",
    alt: "Aditya Birla Capital Health Insurance logo"
  },
  {
    name: "Universal Sompo General Insurance",
    img: "https://www.universalsompo.com/assets/images/logo.png",
    alt: "Universal Sompo General Insurance logo"
  },
  {
    name: "Star Health Insurance",
    img: "https://www.starhealth.in/static/media/star-health-logo.2e6e2e2e.svg",
    alt: "Star Health Insurance logo"
  }
];

const PartnersSection = () => (
  <section className="w-full py-14 bg-white">
    <div className="max-w-6xl mx-auto flex flex-col items-center">
      <div className="text-orange-500 font-semibold text-lg mb-2">PARTNERS</div>
      <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-2 text-center">Our Insurance Partners</h2>
      <div className="text-gray-600 text-lg mb-10 text-center">We're associated with India's most trusted insurance companies</div>
      <div className="w-full flex flex-wrap justify-center items-center gap-12 md:gap-24">
        {partners.map((p) => (
          <div key={p.name} className="flex flex-col items-center">
            <img src={p.img} alt={p.alt} className="h-20 object-contain mb-2" style={{maxWidth: 220}} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PartnersSection;
