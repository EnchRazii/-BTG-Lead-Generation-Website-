import React from "react";
import "./InsurancePartners.css";

const partners = [
  {
    name: "Niva Bupa Health Insurance",
    img: "https://cdn.policyx.com/cms-media/aditya-birla-health-insurance-logo-web-new-20243931-1726736510.webp",
    alt: "Niva Bupa Health Insurance logo"
  },
  {
    name: "Aditya Birla Capital Health Insurance",
    img: "https://cdn.policyx.com/cms-media/care-health-insurance-logo-web3900-1731910648.webp",
    alt: "Aditya Birla Capital Health Insurance logo"
  },
  {
    name: "Universal Sompo General Insurance",
    img: "https://cdn.policyx.com/cms-media/star-health-insurance-logo-web946-1724843013.webp",
    alt: "Universal Sompo General Insurance logo"
  },
  {
    name: "Star Health Insurance",
    img: "https://cdn.policyx.com/cms-media/universal-sompo-health-insuranc-logo-web581-1728363128.webp",
    alt: "Star Health Insurance logo"
  }
];

const InsurancePartners = () => (
  <section className="w-full py-14" style={{ background: 'linear-gradient(90deg, #f1edcfff 0%, #f4f6faffff 100%)' }}>
    <div className="max-w-6xl mx-auto flex flex-col items-center">
      <div className="text-orange-500 font-semibold text-lg mb-2">PARTNERS</div>
      <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-2 text-center">Our Insurance Partners</h2>
      <div className="text-gray-600 text-lg mb-10 text-center">We're associated with India's most trusted insurance companies</div>
      <div className="insurance-partners-slider">
        <div className="insurance-partners-track">
          {[...partners, ...partners].map((p, i) => (
            <div key={p.name + i} className="flex flex-col items-center min-w-[220px]">
              <img src={p.img} alt={p.alt} className="h-20 object-contain mb-2" style={{maxWidth: 220}} />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default InsurancePartners;
