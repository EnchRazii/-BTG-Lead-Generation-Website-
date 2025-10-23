import React from "react";

const AboutSection = () => {
  return (
    <section className="w-full flex flex-col lg:flex-row items-center justify-center py-16 px-4 bg-gradient-to-br  text-black">
      {/* Image Section */}
      <div className="shadow-2xl rounded-2xl border-8 border-white bg-white max-w-[700px] w-full mr-0 lg:mr-16 mb-10 lg:mb-0">
        <img
          src="https://btgleadgeneration.com/wp-content/uploads/2025/09/creative-monitor-tech-digitally-generated-desk-2048x1365.jpg"
          alt="BTG Team at Work"
          className="w-full h-auto object-cover rounded-xl"
        />
      </div>
      {/* Text Section */}
      <div className="max-w-2xl">
        <h2 className="text-5xl font-extrabold mb-8 font-[Montserrat,Arial,sans-serif]">
          BTG Lead Generation
        </h2>
        <p className="text-xl mb-6 leading-relaxed font-[Montserrat,Arial,sans-serif]">
          Our expertise lies in generating <span className="text-[#F97316] font-semibold">exclusive, high-intent inbound calls</span> that connect you directly with individuals searching for your services in real time. Unlike generic lead providers, we focus on <span className="text-[#10B981] font-semibold">quality, exclusivity, and ROI-driven results</span>.
        </p>
        <p className="text-xl leading-relaxed font-[Montserrat,Arial,sans-serif]">
          Whether you are in <span className="text-[#2563EB] font-semibold">health insurance, financial services, auto insurance</span>, final expense, home warranty, SSDI, or travel, we provide <span className="text-[#F97316] font-semibold">targeted solutions that fuel your growth</span>.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
