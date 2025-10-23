import React from "react";
import './PriceIndex.css';

const cards = [
  {
    title: "Health Insurance",
    year: "2025",
    img: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg",
  },
  {
    title: "Term Insurance",
    year: "2025",
    img: "https://images.pexels.com/photos/4386375/pexels-photo-4386375.jpeg",
  },
];

const PriceIndex = () => (
  <section className="bg-[#f6f8fb] py-20">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 px-4">
      {/* Left: Text */}
      <div className="flex-1">
        <div className="text-sm text-[#f59e42] font-semibold mb-2">Price Index</div>
        <h2 className="text-4xl md:text-5xl font-bold text-[#174ea6] mb-4 leading-tight">Insurance Price<br />Index</h2>
        <p className="text-lg text-[#222] max-w-xl">
          India’s first Health and Term Insurance Price Index brings key insights into pricing trends. Track quarterly changes from top insurers using advanced data analytics. Compare prices based on coverage, age, gender, and smoker/non-smoker status.
        </p>
      </div>
      {/* Right: Cards */}
      <div className="flex-1 flex flex-row gap-8 justify-center">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="price-card relative rounded-3xl overflow-hidden shadow-xl bg-gradient-to-b from-[#eaf1fb] to-[#174ea6] w-80 h-96 flex flex-col justify-end p-8 animate-price-card"
            style={{ backgroundImage: `url(${card.img})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#174ea6]/80 z-10"></div>
            <div className="relative z-20 mb-8">
              <div className="text-3xl font-extrabold text-white mb-1">{card.year}</div>
              <div className="text-lg text-white font-medium mb-2">Price Index</div>
              <hr className="border-white/40 mb-2" />
              <div className="text-2xl font-bold text-white">{card.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PriceIndex;
