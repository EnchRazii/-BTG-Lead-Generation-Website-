import React, { useRef, useEffect, useState } from "react";
import './Features.css';
import '../HeroSectionBgAnim.css';

const features = [
  {
    title: "Expert Team",
    desc: "Our experienced professionals use proven strategies to deliver high-quality leads and measurable results for your business.",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#10B981"/><path d="M20 12a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 10c-4.418 0-8 2.239-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.761-3.582-5-8-5z" fill="#fff"/></svg>
    ),
  },
  {
    title: "Performance-Based",
    desc: "You only pay for real results, not for guesswork. Our campaigns are optimized for maximum ROI.",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#8d3aff"/><path d="M28 20a8 8 0 1 1-16 0 8 8 0 0 1 16 0zm-8-4v5h4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
  },
  {
    title: "Custom Solutions",
    desc: "We tailor our lead generation and marketing strategies to fit your unique business needs.",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#3b9797"/><path d="M20 12l6 6-6 6-6-6 6-6z" fill="#fff"/></svg>
    ),
  },
  {
    title: "Dedicated Support",
    desc: "Our team is always available to answer your questions and help you succeed every step of the way.",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#f59e42"/><path d="M28 28v-2a4 4 0 0 0-4-4H16a4 4 0 0 0-4 4v2" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="20" cy="16" r="4" fill="#fff"/></svg>
    ),
  },
];

const Features = () => {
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
    <section ref={sectionRef} className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-4 text-[#174ea6]">Why Choose Us</h2>
        <p className="text-xl text-center text-gray-700 mb-12">Our features are designed to help your business grow faster and smarter.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`feature-card bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center ${animate ? 'animate-fade-up' : ''}`}
              style={animate ? { animationDelay: `${idx * 0.15}s`, animationFillMode: 'both' } : {}}
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 text-base">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
