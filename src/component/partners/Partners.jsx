import React from "react";

const partners = [
  {
    img: "https://cdn.policyx.com/images/aditiya-birla-health-insurance-certificate.webp",
    alt: "Aditya Birla Health Insurance Certificate",
  },
  {
    img: "https://cdn.policyx.com/images/care-health-insurance-certificate.webp",
    alt: "Care Health Insurance Certificate 1",
  },
  {
    img: "https://cdn.policyx.com/images/care-health-insurance-claim-settlement-certificate.webp",
    alt: "Care Health Insurance Certificate 2",
  },
  {
    img: "https://cdn.policyx.com/images/manipal-health-insurance-certificate.webp",
    alt: "Manipal Cigna Certificate",
  },
  
];

const Partners = () => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-[#174ea6] mb-12">Recognized By Partners</h2>
      <div className="flex flex-wrap justify-center items-center gap-8">
        {partners.map((partner, idx) => (
          <div
            key={idx}
            className="bg-white  p-2 flex items-center justify-center transition-transform duration-300 hover:scale-105"
            style={{ minWidth: 260, minHeight: 170 }}
          >
            <img
              src={partner.img}
              alt={partner.alt}
              className="object-contain w-60 h-36"
              draggable="false"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Partners;
