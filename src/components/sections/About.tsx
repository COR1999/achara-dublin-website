'use client';

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-yellow-600">Story</span>
            </h2>
            <div className="space-y-4 text-lg text-gray-600">
              <p>
                achara is a new restaurant in Dublin from the crew behind Crudo and Happy's. 
                We've been obsessed with Thai food since our first travels across South East Asia.
              </p>
              <p>
                The flavours, the price, the smell of grilled meats walking around Chiang Mai, 
                the hustle and bustle of the night markets, that first pad Kra Pao after a 
                12 hour night train to Surat Thani.
              </p>
              <div className="pt-4">
                <a
                  href="/about"
                  className="inline-flex items-center text-yellow-600 font-semibold hover:text-yellow-700 transition-colors duration-300"
                >
                  Read our full story
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600 mb-2">Fresh Daily</div>
                <div className="text-sm text-gray-600">Ingredients sourced locally</div>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600 mb-2">Charcoal Grilled</div>
                <div className="text-sm text-gray-600">Traditional cooking methods</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="/images/achara-about.jpg"
              alt="Chef preparing authentic Thai cuisine at Achara Dublin"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `data:image/svg+xml;base64,${btoa(
                  `<svg width="500" height="400" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="warmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#8B4513;stop-opacity:1" />
                        <stop offset="50%" style="stop-color:#CD853F;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#F4A460;stop-opacity:1" />
                      </linearGradient>
                    </defs>
                    <rect width="500" height="400" fill="url(#warmGrad)"/>
                    <circle cx="150" cy="100" r="20" fill="#FFBF00" fill-opacity="0.4"/>
                    <circle cx="350" cy="150" r="25" fill="#FFBF00" fill-opacity="0.3"/>
                    <circle cx="250" cy="300" r="30" fill="#FFBF00" fill-opacity="0.5"/>
                    <circle cx="100" cy="300" r="15" fill="#FFBF00" fill-opacity="0.3"/>
                    <circle cx="400" cy="300" r="20" fill="#FFBF00" fill-opacity="0.4"/>
                    <text x="250" y="190" text-anchor="middle" fill="#FFF8DC" font-size="20" font-family="Arial">Authentic Thai</text>
                    <text x="250" y="220" text-anchor="middle" fill="#FFF8DC" font-size="20" font-family="Arial">Kitchen Experience</text>
                  </svg>`
                )}`;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}