import React, { useState, useEffect, useRef } from "react";
import './HeroSectionBgAnim.css';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [textVisible, setTextVisible] = useState(false);
  const textRef = useRef(null);

  const slides = [
    'https://i.pinimg.com/736x/59/5c/ca/595ccaff30c6cda82b35566646fc27be.jpg', // Auto insurance theme
    'https://i.pinimg.com/1200x/69/84/17/6984179622edda279e0eb24b5908b169.jpg', // Health insurance theme
    'https://i.pinimg.com/1200x/82/58/12/82581245a0ba766806cfd4bb37823afa.jpg', // Family/insurance protection theme
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  // Intersection Observer for text animation
  useEffect(() => {
    const node = textRef.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setTextVisible(entry.isIntersecting);
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full h-[700px] overflow-hidden flex items-center justify-center">
      {/* Background Image Slider */}
      <div className="absolute inset-0 w-full h-full z-0">
        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide}
            alt={`Slide ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover ${
              index === currentSlide ? 'opacity-30 animate-fade-in' : 'opacity-0'
            }`}
            style={{ zIndex: index === currentSlide ? 1 : 0, transition: 'opacity 0.2s linear' }}
          />
        ))}
        <div className="absolute inset-0 bg-black opacity-50"></div> {/* Overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center justify-center h-full text-center">
        {/* Text Section */}
        <div className="text-white max-w-2xl" ref={textRef}>
          <h1 className={`text-5xl lg:text-6xl font-bold leading-tight mb-6 ${textVisible ? 'animate-fade-up' : ''}`}>
            Welcome to <span className="text-[#174ea6]">BTG</span> <br /> Lead Generation
          </h1>
          <p className={`text-lg mb-4 ${textVisible ? 'animate-fade-up' : ''}`} style={{ animationDelay: textVisible ? '0.2s' : undefined, animationFillMode: 'both' }}>
            At BTG Lead Generation, we don’t just deliver leads—we deliver high-quality, exclusive customers ready to engage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <button className="text-white font-bold px-6 py-3 bg-[#174ea6] rounded-lg shadow-lg transition transform hover:scale-105">
              LEARN MORE
            </button>
            <button className="text-white font-bold px-6 py-3 bg-[#174ea6] rounded-lg shadow-lg transition transform hover:scale-105">
              Book a free call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
