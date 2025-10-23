import React, { useState } from "react";

const FeedbackSection = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', title: '', review: '' });
  const [message, setMessage] = useState('');

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Integration Point: Handle Submit & Call Feedback API
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // API expects { name, email, review } (title is optional)
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          review: form.review,
          title: form.title, // extra field
          rating: rating,    // added rating field
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage(data.message || "Thank you for your feedback!");
        setForm({ name: "", email: "", title: "", review: "" });
        setRating(0);
      } else {
        setMessage(data.message || "Failed to submit feedback.");
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again later.");
    }
  };
  // ✅ Integration Point Ends

  // ✅ NEW FUNCTION: Call Rating API directly when user clicks star
  const handleRating = async (star) => {
    setRating(star);
    try {
      const response = await fetch("http://localhost:5000/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: star }),
      });
      const data = await response.json();
      if (response.ok) {
        console.log("Rating saved:", data);
      } else {
        console.error("Failed to save rating:", data);
      }
    } catch (error) {
      console.error("Error saving rating:", error);
    }
  };
  // ✅ Rating API Integration Ends

  return (
    <div
      className="w-full min-h-screen bg-[#eaf1fb] flex flex-col items-center justify-center py-10"
      style={{
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Crect width=\'40\' height=\'40\' fill=\'%23eaf1fb\'/%3E%3Cpath d=\'M0 0L40 40M40 0L0 40\' stroke=\'%23dbeafe\' stroke-width=\'0.5\'/%3E%3C/svg%3E")',
        backgroundRepeat: "repeat",
      }}
    >
      {/* Top Card */}
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg flex flex-col md:flex-row items-center justify-between px-8 py-8 mb-10 mt-6">
        <div className="flex-1 flex flex-col items-center md:items-start">
          <div className="text-lg font-semibold text-gray-700 mb-2 text-center md:text-left">
            Share your Valuable Feedback
          </div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-5xl text-blue-500 font-bold">4.7</span>
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <polygon
                points="30,6 36.18,22.09 53,22.09 39.09,33.18 45.27,49.27 30,38.18 14.73,49.27 20.91,33.18 7,22.09 23.82,22.09"
                fill="#2563eb"
              />
            </svg>
          </div>
          <div className="text-gray-500 text-sm">
            Rated by <span className="text-blue-600 font-semibold">2705</span>{" "}
            customers
          </div>
        </div>
        <div className="flex-1 flex flex-col items-center md:items-end mt-6 md:mt-0">
          <div className="font-semibold text-gray-700 mb-2">
            Was the Information Helpful?
          </div>
          <div className="text-sm text-gray-500 mb-1">Select Your Rating</div>
          <div className="flex gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                // ✅ Integration Point: Call rating API on star click
                onClick={() => handleRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                aria-label={`Rate ${star}`}
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill={(hover || rating) >= star ? "#ffc107" : "#e0e0e0"}
                >
                  <polygon points="12,2 15,9 22,9.3 17,14 18.5,21 12,17.5 5.5,21 7,14 2,9.3 9,9" />
                </svg>
              </button>
            ))}
          </div>
          {/* This button is still for feedback form */}
          <button
            onClick={handleSubmit}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2 rounded-lg shadow transition"
          >
            Submit Review
          </button>
        </div>
      </div>

      {/* Feedback Form */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-center mt-8">
        {/* Illustration */}
        <div className="flex-1 flex flex-col items-center md:items-start mb-8 md:mb-0">
          <div className="relative w-64 h-72 flex items-end">
            <img
              src="https://cdn.policyx.com/images/feedback-form-banner-image.webp"
              className="w-100 h-100 object-contain select-none"
              draggable="false"
            />
            {/* Stars and icons */}
            <svg className="absolute left-0 top-0" width="40" height="40">
              <circle cx="20" cy="20" r="8" fill="#facc15" />
            </svg>
            <svg className="absolute right-0 top-8" width="32" height="32">
              <rect width="32" height="16" rx="4" fill="#a7f3d0" />
              <rect y="20" width="32" height="8" rx="4" fill="#fbbf24" />
            </svg>
            <svg className="absolute left-10 bottom-10" width="24" height="24">
              <circle cx="12" cy="12" r="12" fill="#60a5fa" />
            </svg>
            <svg className="absolute right-10 bottom-0" width="28" height="28">
              <polygon points="14,2 26,26 2,26" fill="#f472b6" />
            </svg>
          </div>
        </div>
        {/* Form */}
        <form
          onSubmit={handleSubmit} // ✅ Integration Point: Form Submit triggers feedback API
          className="flex-1 px-8 py-10 flex flex-col gap-4 max-w-xl mx-auto"
        >
          <div className="text-orange-500 font-bold text-sm mb-1">REVIEW</div>
          <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
            Feedback Form
          </div>
          <div className="text-gray-500 mb-4">
            Do you have any thoughts you'd like to share?
          </div>
          <input
            name="name"
            value={form.name}
            onChange={handleInput}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Name"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleInput}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Email"
          />
          <input
            name="title"
            value={form.title}
            onChange={handleInput}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Title"
          />
          <textarea
            name="review"
            value={form.review}
            onChange={handleInput}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 min-h-[80px]"
            placeholder="Write Your Review"
          />
          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-2 rounded-lg shadow mt-2 transition"
          >
            Submit Review
          </button>
          {message && (
            <p className="mt-2 text-center text-sm font-semibold text-green-600">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default FeedbackSection;
