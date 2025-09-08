'use client';

export default function AboutPage() {
  const values = [
    {
      icon: "🌱",
      title: "Fresh Ingredients",
      description: "We source the finest local produce and import authentic Thai ingredients for the perfect balance of flavors.",
    },
    {
      icon: "🔥",
      title: "Traditional Techniques",
      description: "Our charcoal grilling and traditional cooking methods ensure authentic taste and aroma in every dish.",
    },
    {
      icon: "❤️",
      title: "Warm Hospitality",
      description: "Thai hospitality is at the heart of our service, making every guest feel welcome and valued.",
    },
    {
      icon: "🎯",
      title: "Excellence",
      description: "We strive for perfection in every aspect, from ingredient selection to presentation and service.",
    },
  ];

  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-yellow-400">achara</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Bringing the authentic flavors of Northern Thailand to the heart of Dublin
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl font-bold mb-6">Our Story</h2>
            <div className="space-y-6 text-lg text-gray-600">
              <p>
                achara is a new restaurant in Dublin from the crew behind Crudo and Happy's. 
                We've been obsessed with Thai food since our first travels across South East Asia.
              </p>
              <p>
                The flavours, the price, the smell of grilled meats walking around Chiang Mai, 
                the hustle and bustle of the night markets, that first pad Kra Pao after a 
                12 hour night train to Surat Thani.
              </p>
              <h3 className="text-2xl font-semibold text-gray-800 pt-4">Local Produce. Thai Flavours.</h3>
              <p>
                The menu will change regularly as different produce will come in and out of season. 
                With a big focus on using local sustainable suppliers, expect to see variations on 
                authentic dishes depending on what we can get our hands on.
              </p>
              <p>
                Our custom made charcoal burning grill was made by Pat and Jim of Smokin' soul 
                in Co. Wexford to include certain features that enable us to grill like they 
                would in Thailand.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="/images/achara-about.jpg"
              alt="Authentic Thai cuisine preparation at Achara Dublin"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div 
              className="w-full h-96 bg-gradient-to-br from-amber-900 via-orange-800 to-yellow-700 rounded-lg shadow-lg items-center justify-center hidden"
              style={{ display: 'none' }}
            >
              <div className="text-center text-white">
                <div className="text-4xl mb-4">🍽️</div>
                <p className="text-xl font-semibold mb-2">Authentic Thai</p>
                <p className="text-lg opacity-90">Kitchen Experience</p>
                <p className="text-sm mt-4 opacity-70">Add achara-about.jpg to show real image</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-yellow-50 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Experience Authentic Thai Hospitality</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join us for an unforgettable dining experience where traditional Thai flavors 
            meet modern culinary excellence in the heart of Dublin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/reservations"
              className="bg-yellow-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors duration-300"
            >
              Make a Reservation
            </a>
            <a
              href="/menu"
              className="border-2 border-yellow-600 text-yellow-600 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-600 hover:text-white transition-all duration-300"
            >
              View Our Menu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}