import React, { useEffect, useRef, useState } from "react";
import './Services.css';
import '../HeroSectionBgAnim.css';

const services = [
  {
    title: "Affordable Care Act (ACA) Health Insurance",
    img: "https://images.pexels.com/photos/7551670/pexels-photo-7551670.jpeg",
    link: "#",
  },
  {
    title: "Auto Insurance",
    img: "https://images.pexels.com/photos/3769138/pexels-photo-3769138.jpeg",
    link: "#",
  },
  {
    title: "Final Expense Insurance (FE)",
    img: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
    link: "#",
  },
  {
    title: "Flight Booking & Travel",
    img: "https://images.pexels.com/photos/21014/pexels-photo.jpg",
    link: "#",
  },
  {
    title: "Family Health Insurance",
    img: "https://images.pexels.com/photos/5255185/pexels-photo-5255185.jpeg",
    link: "#",
  },
  {
    title: "Comprehensive Health Plans",
    img: "https://images.pexels.com/photos/3952234/pexels-photo-3952234.jpeg",
    link: "#",
  },
  {
    title: "Family Protection Insurance",
    img: "https://i.pinimg.com/736x/47/88/20/4788207174cddd4683cc438f9fed68c4.jpg",
    link: "#",
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setAnimate(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`py-20 bg-white ${animate ? 'services-animate' : ''}`}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl font-extrabold text-center mb-4 text-[#174ea6]">Industries We Serve</h2>
        <p className="text-xl text-center text-gray-700 mb-12">
          We specialize in performance-based marketing, meaning you only pay for results—not for guesswork.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-xl shadow-lg border-2 border-purple-100 hover:shadow-2xl transition-all duration-300 flex flex-col items-center p-6 ${animate ? 'animate-fade-up' : ''}`}
              style={animate ? { animationDelay: `${idx * 0.1}s`, animationFillMode: 'both' } : {}}
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-56 object-cover rounded-lg mb-6"
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                {service.title}
              </h3>
              <a
                href={service.link}
                className="mt-auto w-full block bg-[#174ea6] text-white text-lg font-bold py-3 rounded-md text-center hover:bg-[#6c28b6] transition"
              >
                READ MORE
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
