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
            <div className="space-y-6 text-lg text-gray-600">
              <p>
                Achara brings the authentic flavors of Northern Thailand to Dublin, 
                combining traditional recipes passed down through generations with 
                modern culinary techniques and the finest local ingredients.
              </p>
              <p>
                Our name &quot;Achara&quot; means &quot;good conduct&quot; in Thai, reflecting our 
                commitment to excellence in every aspect of our restaurant - from 
                our carefully sourced ingredients to our warm, welcoming service.
              </p>
              <p>
                We specialize in the bold, aromatic cuisine of Northern Thailand, 
                featuring dishes that are less familiar to Western palates but 
                represent the true heart of Thai cooking.
              </p>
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