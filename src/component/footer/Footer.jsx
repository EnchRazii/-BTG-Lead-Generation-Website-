const Footer = () => (
  <footer className="bg-[#153A5B] pt-32 pb-8 relative overflow-hidden">
    {/* Top Section: Newsletter & Image */}
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 md:px-0 relative z-10">
      {/* Left: Image with half-circle bg and paper plane */}
      <div className="relative flex-shrink-0 mb-8 md:mb-0 flex items-end">
        {/* Half-circle background */}
        <div className="absolute -left-16 bottom-0 w-80 h-64 rounded-l-full rounded-br-[0] overflow-hidden z-0">
          <img src="https://bracketweb.com/insuba-html/assets/images/shapes/newsletter-shape-1-1.png" alt="Newsletter Visual" className="object-cover w-full h-full" />
        </div>
        {/* Main image */}
        <img src="https://bracketweb.com/insuba-html/assets/images/resources/newsletter-1-1.png" alt="Newsletter Visual" className="relative z-10 w-56 h-72 object-cover" />
        {/* Paper plane SVG */}
        <svg className="absolute -top-8 left-40 w-24 h-16 z-20" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 30 Q50 10 90 10" stroke="#222" strokeWidth="2" strokeDasharray="6 6" fill="none"/>
          <polygon points="90,10 80,5 82,15" fill="#fff" stroke="#222" strokeWidth="2"/>
        </svg>
      </div>
      {/* Center: Newsletter */}
      <div className="flex-1 flex flex-col items-center md:items-start md:ml-8">
        <div className="rounded-tl-[120px] rounded-br-[120px] bg-gradient-to-r from-[#1B5FAF] to-[#1B8FBF] p-8 w-full max-w-xl relative overflow-hidden">
          <h3 className="text-white text-2xl md:text-3xl font-bold mb-6">Subscribe To Our Newsletter</h3>
          <form className="flex w-full">
            <input type="email" placeholder="Your email address" className="flex-1 px-8 py-4 rounded-l-full outline-none text-[#153A5B] bg-white text-lg" />
            <button type="submit" className="bg-[#222] text-white px-12 py-4 rounded-r-full font-semibold -ml-2 text-lg border-4 border-white hover:bg-[#1B5FAF] transition">subscribe</button>
          </form>
        </div>
      </div>
    </div>

    {/* Bottom Section: Info, Services, Map, Gallery */}
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mt-20 px-4 md:px-0 relative z-10">
      {/* Logo & About */}
      <div>
        <div className="flex items-center mb-4">
          <h1 className="text-2xl font-bold text-white ">MyWebsite</h1>
        </div>
        <p className="text-white/80 mb-6">We help businesses maximize their online presence with a personalized approach digital marketing and get the latest of update of our company.</p>
        <div className="flex space-x-4">
          <a href="#" className="bg-white/10 hover:bg-white/20 rounded-full p-2"><svg fill="#fff" width="20" height="20" viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.41 3.6 8.07 8.19 8.93v-6.32h-2.47v-2.61h2.47v-2c0-2.44 1.46-3.78 3.7-3.78 1.07 0 2.19.19 2.19.19v2.41h-1.24c-1.22 0-1.6.76-1.6 1.54v1.64h2.72l-.44 2.61h-2.28v6.32c4.59-.86 8.19-4.52 8.19-8.93 0-5.5-4.46-9.96-9.96-9.96z"/></svg></a>
          <a href="#" className="bg-white/10 hover:bg-white/20 rounded-full p-2"><svg fill="#fff" width="20" height="20" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.242-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.396 3.678 1.378 2.696 2.36 2.431 3.472 2.372 4.752.013 8.332 0 8.741 0 12c0 3.259.013 3.668.072 4.948.059 1.28.324 2.392 1.306 3.374.982.982 2.094 1.247 3.374 1.306C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.28-.059 2.392-.324 3.374-1.306.982-.982 1.247-2.094 1.306-3.374.059-1.28.072-1.689.072-4.948 0-3.259-.013-3.668-.072-4.948-.059-1.28-.324-2.392-1.306-3.374-.982-.982-2.094-1.247-3.374-1.306C15.668.013 15.259 0 12 0z"/></svg></a>
          <a href="#" className="bg-white/10 hover:bg-white/20 rounded-full p-2"><svg fill="#fff" width="20" height="20" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.242-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.396 3.678 1.378 2.696 2.36 2.431 3.472 2.372 4.752.013 8.332 0 8.741 0 12c0 3.259.013 3.668.072 4.948.059 1.28.324 2.392 1.306 3.374.982.982 2.094 1.247 3.374 1.306C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.28-.059 2.392-.324 3.374-1.306.982-.982 1.247-2.094 1.306-3.374.059-1.28.072-1.689.072-4.948 0-3.259-.013-3.668-.072-4.948-.059-1.28-.324-2.392-1.306-3.374-.982-.982-2.094-1.247-3.374-1.306C15.668.013 15.259 0 12 0z"/></svg></a>
          <a href="#" className="bg-white/10 hover:bg-white/20 rounded-full p-2"><svg fill="#fff" width="20" height="20" viewBox="0 0 24 24"><path d="M24 4.557a9.93 9.93 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.564-2.005.974-3.127 1.195a4.92 4.92 0 0 0-8.384 4.482C7.691 8.095 4.066 6.13 1.64 3.161c-.542.929-.856 2.01-.856 3.17 0 2.188 1.115 4.116 2.823 5.247a4.904 4.904 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 0 1 0 21.543a13.94 13.94 0 0 0 7.548 2.212c9.057 0 14.009-7.496 14.009-13.986 0-.213-.005-.425-.014-.636A10.012 10.012 0 0 0 24 4.557z"/></svg></a>
        </div>
      </div>
      {/* Services */}
      <div>
        <h4 className="text-white text-xl font-bold mb-4 border-b-2 border-[#1B8FBF] inline-block pb-1">Services</h4>
        <ul className="text-white/80 space-y-2">
          <li>Why Choose Us</li>
          <li>Our Solution</li>
          <li>Partners</li>
          <li>Core Values</li>
          <li>Our Projects</li>
        </ul>
      </div>
      {/* Map & Contact */}
      <div>
        <h4 className="text-white text-xl font-bold mb-4 border-b-2 border-[#1B8FBF] inline-block pb-1">Map</h4>
        <ul className="text-white/80 space-y-2">
          <li>Hours of Government: <br /> Mon-Fri: 8.00 am. - 6.00 pm.</li>
          <li className="flex items-center"><svg fill="#1B8FBF" width="18" height="18" viewBox="0 0 24 24" className="mr-2"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>13/A, Miranda Halim City. Stanhope, IA 50246</li>
          <li className="flex items-center"><svg fill="#1B8FBF" width="18" height="18" viewBox="0 0 24 24" className="mr-2"><path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C10.07 22 2 13.93 2 4.5a1 1 0 0 1 1-1H6.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01l-2.2 2.2z"/></svg>+099 695 695 35</li>
          <li>+515-826-5572</li>
        </ul>
      </div>
      {/* Gallery */}
      <div>
        <h4 className="text-white text-xl font-bold mb-4 border-b-2 border-[#1B8FBF] inline-block pb-1">Gallery</h4>
        <div className="grid grid-cols-3 gap-2">
          <img src="https://i.ibb.co/6bQ7Q7B/woman-tablet.png" alt="Gallery 1" className="rounded-lg w-16 h-16 object-cover" />
          <img src="https://i.ibb.co/6bQ7Q7B/woman-tablet.png" alt="Gallery 2" className="rounded-lg w-16 h-16 object-cover" />
          <img src="https://i.ibb.co/6bQ7Q7B/woman-tablet.png" alt="Gallery 3" className="rounded-lg w-16 h-16 object-cover" />
          <img src="https://i.ibb.co/6bQ7Q7B/woman-tablet.png" alt="Gallery 4" className="rounded-lg w-16 h-16 object-cover" />
          <img src="https://i.ibb.co/6bQ7Q7B/woman-tablet.png" alt="Gallery 5" className="rounded-lg w-16 h-16 object-cover" />
          <img src="https://i.ibb.co/6bQ7Q7B/woman-tablet.png" alt="Gallery 6" className="rounded-lg w-16 h-16 object-cover" />
        </div>
      </div>
    </div>

    {/* Copyright */}
    <div className="text-center text-white/70 mt-12 text-sm">
      © Copyright 2025 by insuba HTML Template.
    </div>
  </footer>
);

export default Footer;
