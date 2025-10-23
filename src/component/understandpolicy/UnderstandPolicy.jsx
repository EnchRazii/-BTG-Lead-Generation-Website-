import React, { useState } from "react";

const icons = [
  (
    <svg width="32" height="32" fill="none" viewBox="0 0 32 32">
      <rect x="6" y="6" width="20" height="20" rx="4" stroke="#2563eb" strokeWidth="2" />
      <rect x="10" y="10" width="12" height="12" rx="2" fill="#fff" stroke="#2563eb" strokeWidth="2" />
    </svg>
  ),
  (
    <svg width="32" height="32" fill="none" viewBox="0 0 32 32">
      <rect x="6" y="6" width="20" height="20" rx="4" stroke="#2563eb" strokeWidth="2" />
      <path d="M12 20v-4l4-4 4 4v4" stroke="#2563eb" strokeWidth="2" />
    </svg>
  ),
  (
    <svg width="32" height="32" fill="none" viewBox="0 0 32 32">
      <rect x="6" y="6" width="20" height="20" rx="4" stroke="#2563eb" strokeWidth="2" />
      <rect x="12" y="12" width="8" height="8" rx="1" fill="#fff" stroke="#2563eb" strokeWidth="2" />
      <path d="M16 12v8" stroke="#2563eb" strokeWidth="2" />
    </svg>
  ),
];

const UnderstandPolicy = () => {
  const [loading, setLoading] = useState(false);

  // ✅ API call for Select Product
  const handleSelectProduct = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/policy/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Auto Insurance",
          description: "Comprehensive auto insurance coverage",
        }),
      });

      const data = await res.json();
      console.log("✅ Product API response:", data);
      alert("Product added successfully!");
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#f6f8fb] py-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 px-4">
        {/* Left: Text */}
        <div className="flex-1 mb-8 lg:mb-0">
          <h2 className="text-4xl md:text-3xl font-extrabold text-gray-800 mb-4">
            Understand Your Policy
          </h2>
          <p className="text-lg text-gray-600 max-w-xl">
            Know what features & benefits your policy has to offer and read terms & conditions in simple language.
          </p>
        </div>

        {/* Right: Form Card */}
        <div className="flex-1 flex flex-col items-center">
          <div className="bg-white rounded-3xl shadow-sm p-8 flex flex-col lg:flex-row items-center gap-6 w-200 mb-6">
            {["Select Product", "Select Insurer", "Select Policy"].map((label, idx) => (
              <div key={label} className="flex flex-col items-center flex-1 min-w-[180px]">
                <div className="mb-2">{icons[idx]}</div>
                <button
                  className="w-full px-6 py-3 bg-white border border-gray-300 rounded-xl text-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  onClick={label === "Select Product" ? handleSelectProduct : undefined}
                  disabled={loading && label === "Select Product"}
                >
                  {loading && label === "Select Product" ? "Loading..." : label}
                </button>
              </div>
            ))}
            <button className="px-8 py-3 bg-[#2563eb] text-white text-lg font-bold rounded-xl shadow-lg hover:bg-[#174ea6] transition min-w-[140px] mt-6 lg:mt-0">
              Check now
            </button>
          </div>

          {/* Bottom Buttons */}
          <div className="flex flex-wrap gap-4 justify-center w-full">
            {["Network Hospitals", "Health Plan Comparison", "Term Plan Comparison"].map((label) => (
              <button
                key={label}
                className="flex items-center px-6 py-2 bg-white rounded-full shadow border border-gray-200 text-gray-700 text-base font-medium hover:bg-gray-100 transition"
              >
                {label}
                <svg
                  className="ml-2"
                  width="18"
                  height="18"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 18l6-6-6-6"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnderstandPolicy;
