import React, { useState } from "react";
import './CuratedContent.css';

const tabs = ["All", "Health", "Term", "Life"];
const blogs = [
  {
    title: "What Is Health Insurance for Self-Employed?",
    author: "Anshika Ojha",
    date: "Sep, 2025",
    time: "6 min read",
    img: "https://i.ibb.co/6bQ7Q7B/health-self-employed.png",
    icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="30" fill="#EAF1FB"/><path d="M40 30a10 10 0 1 1-20 0 10 10 0 0 1 20 0z" fill="#2563eb"/><path d="M30 25v10M25 30h10" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>,
  },
  {
    title: "What Are Monthly Health Insurance Plans?",
    author: "Anshika Ojha",
    date: "Sep, 2025",
    time: "6 min read",
    img: "https://i.ibb.co/6bQ7Q7B/monthly-health.png",
    icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="30" fill="#EAF1FB"/><rect x="20" y="25" width="20" height="10" rx="2" fill="#2563eb"/><rect x="27" y="30" width="6" height="2" rx="1" fill="#fff"/></svg>,
  },
  {
    title: "How to Reduce Your Health Insurance Premium?",
    author: "Anshika Ojha",
    date: "Sep, 2025",
    time: "6 min read",
    img: "https://i.ibb.co/6bQ7Q7B/reduce-premium.png",
    icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="30" fill="#EAF1FB"/><rect x="22" y="22" width="16" height="16" rx="4" fill="#2563eb"/><path d="M30 28v4" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>,
  },
  {
    title: "Bajaj Allianz 1 Crore Term Insurance",
    author: "Himanshu Kumar",
    date: "Aug, 2025",
    time: "8 min read",
    img: "https://i.ibb.co/6bQ7Q7B/bajaj-allianz.png",
    icon: <svg width="60" height="60" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="30" fill="#EAF1FB"/><text x="15" y="35" fontSize="18" fill="#2563eb">BAJAJ</text></svg>,
  },
  {
    title: "LIC Jeevan Amar Term Plan Review",
    author: "Rohit Sharma",
    date: "Jul, 2025",
    time: "7 min read",
    img: "https://i.ibb.co/6bQ7Q7B/lic-term.png",
    icon: <svg width='60' height='60' viewBox='0 0 60 60' fill='none'><circle cx='30' cy='30' r='30' fill='#EAF1FB'/><text x='15' y='35' fontSize='18' fill='#2563eb'>LIC</text></svg>,
  },
  {
    title: "Best Family Floater Health Insurance",
    author: "Priya Singh",
    date: "Jun, 2025",
    time: "5 min read",
    img: "https://i.ibb.co/6bQ7Q7B/family-floater.png",
    icon: <svg width='60' height='60' viewBox='0 0 60 60' fill='none'><circle cx='30' cy='30' r='30' fill='#EAF1FB'/><rect x='20' y='25' width='20' height='10' rx='2' fill='#2563eb'/></svg>,
  },
  {
    title: "How to File a Health Insurance Claim?",
    author: "Amit Verma",
    date: "May, 2025",
    time: "6 min read",
    img: "https://i.ibb.co/6bQ7Q7B/claim-process.png",
    icon: <svg width='60' height='60' viewBox='0 0 60 60' fill='none'><circle cx='30' cy='30' r='30' fill='#EAF1FB'/><rect x='22' y='22' width='16' height='16' rx='4' fill='#2563eb'/></svg>,
  },
  {
    title: "Max Life Smart Secure Plus Plan",
    author: "Suman Gupta",
    date: "Apr, 2025",
    time: "8 min read",
    img: "https://i.ibb.co/6bQ7Q7B/maxlife.png",
    icon: <svg width='60' height='60' viewBox='0 0 60 60' fill='none'><circle cx='30' cy='30' r='30' fill='#EAF1FB'/><text x='10' y='35' fontSize='18' fill='#2563eb'>MAXLIFE</text></svg>,
  },
  {
    title: "Star Health Comprehensive Plan Review",
    author: "Deepak Mehta",
    date: "Mar, 2025",
    time: "7 min read",
    img: "https://i.ibb.co/6bQ7Q7B/starhealth.png",
    icon: <svg width='60' height='60' viewBox='0 0 60 60' fill='none'><circle cx='30' cy='30' r='30' fill='#EAF1FB'/><text x='10' y='35' fontSize='18' fill='#2563eb'>STAR</text></svg>,
  },
];

const CuratedContent = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabNames = ["All", "Health", "Term", "Life"];
  const tabFilters = [
    () => true,
    (blog) => blog.title.toLowerCase().includes("health"),
    (blog) => blog.title.toLowerCase().includes("term"),
    (blog) => blog.title.toLowerCase().includes("life"),
  ];
  const [sliderIndex, setSliderIndex] = useState(0);
  const filteredBlogs = blogs.filter(tabFilters[activeTab]);
  const cardsPerPage = 4;
  const maxIndex = Math.max(0, filteredBlogs.length - cardsPerPage);

  React.useEffect(() => {
    setSliderIndex(0);
  }, [activeTab]);

  const handlePrev = () => {
    setSliderIndex((prev) => (prev - 1 < 0 ? maxIndex : prev - 1));
  };
  const handleNext = () => {
    setSliderIndex((prev) => (prev + 1 > maxIndex ? 0 : prev + 1));
  };

  let visibleBlogs = filteredBlogs.slice(sliderIndex, sliderIndex + cardsPerPage);
  if (visibleBlogs.length < cardsPerPage && filteredBlogs.length > cardsPerPage) {
    visibleBlogs = visibleBlogs.concat(filteredBlogs.slice(0, cardsPerPage - visibleBlogs.length));
  }

  return (
    <section className="bg-gradient-to-br from-yellow-20 via-white to-yellow-20 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-sm text-[#f59e42] font-semibold mb-2 ml-150">BLOGS</div>
        <h2 className="text-4xl md:text-5xl font-bold text-center text-[#174ea6] mb-8">Curated Content</h2>
        <div className="flex justify-center gap-4 mb-10 CuratedContent-tabs">
          {tabNames.map((tab, idx) => (
            <button
              key={tab}
              className={`px-10 py-3 rounded-full text-lg font-semibold transition-all duration-200 shadow ${activeTab === idx ? 'bg-[#eaf1fb] text-[#174ea6] scale-105' : 'bg-[#f6f8fb] text-gray-500 hover:bg-blue-50'}`}
              onClick={() => { setActiveTab(idx); setSliderIndex(0); }}
              tabIndex={0}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="relative flex items-center justify-center">
          <button
            className="absolute left-0 z-10 bg-[#eaf1fb] rounded-full w-16 h-16 flex items-center justify-center text-[#2563eb] text-3xl shadow hover:bg-[#dbeafe] transition"
            onClick={handlePrev}
            aria-label="Previous"
          >
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-full CuratedContent-slider transition-transform duration-500" style={{transform: `translateX(0)`}}>
            {visibleBlogs.map((blog, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-[#f9fafb] to-[#eef2ff] rounded-2xl shadow-lg border border-gray-100 p-8 flex flex-col items-start justify-between min-h-[340px] max-w-xs mx-auto"
                style={{
                  animation: `fadeInUp 0.7s cubic-bezier(0.4,0,0.2,1) ${idx * 0.12 + 0.2}s both`,
                }}
              >
                <div className="mb-4">{blog.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{blog.title}</h3>
                <div className="flex items-center gap-2 mt-auto">
                  <img src="https://i.ibb.co/6bQ7Q7B/author.png" alt={blog.author} className="w-7 h-7 rounded-full object-cover" />
                  <span className="font-semibold text-gray-800 text-sm">{blog.author}</span>
                </div>
                <div className="text-gray-500 text-xs mt-1">{blog.date} &bull; {blog.time}</div>
              </div>
            ))}
          </div>
          <button
            className="absolute right-0 z-10 bg-[#eaf1fb] rounded-full w-16 h-16 flex items-center justify-center text-[#2563eb] text-3xl shadow hover:bg-[#dbeafe] transition"
            onClick={handleNext}
            aria-label="Next"
          >
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
        <div className="mt-16 flex items-center justify-center CuratedContent-experts">
          <div className="bg-[#174ea6] rounded-full flex items-center px-8 py-4 gap-6 shadow-lg w-250 ">
            <div className="flex -space-x-4">
              <img src="https://cdn.policyx.com/images/authors/13911.webp" alt="Expert 1" className="w-12 h-12 rounded-full border-4 border-white object-cover" />
              <img src="https://cdn.policyx.com/images/authors/13911.webp" alt="Expert 2" className="w-12 h-12 rounded-full border-4 border-white object-cover" />
              <img src="https://cdn.policyx.com/images/authors/13911.webp" alt="Expert 3" className="w-12 h-12 rounded-full border-4 border-white object-cover" />
              <span className="bg-[#2563eb] text-white font-bold px-4 py-2 rounded-full ml-2">9K+</span>
            </div>
            <span className="text-white text-lg font-semibold">Insurance Experts to Help You</span>
            <div className="flex items-center ml-auto gap-4">
              <button className="flex items-center gap-2 bg-white text-[#174ea6] font-bold px-6 py-3 rounded-full shadow hover:bg-[#eaf1fb] transition">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#2563eb"/>
                  <path d="M17.707 16.293l-2.387-2.387a1 1 0 0 0-1.32-.083l-1.13.847a11.05 11.05 0 0 1-4.224-4.224l.847-1.13a1 1 0 0 0-.083-1.32L7.707 6.293a1 1 0 0 0-1.414 0l-1.1 1.1c-.78.78-.78 2.047 0 2.828 2.36 2.36 5.18 5.18 7.54 7.54.78.78 2.047.78 2.828 0l1.1-1.1a1 1 0 0 0 0-1.414z" fill="#fff"/>
                </svg>
                <div className="flex flex-col items-start">
                  <span>Call Us Anytime</span>
                  <span className="text-[#2563eb] font-bold text-base mt-1">1800-4200-269</span>
                </div>
              </button>
              
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default CuratedContent;
