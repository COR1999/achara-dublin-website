export default function Contact() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Visit <span className="text-yellow-600">Us</span>
          </h2>
          <p className="text-xl text-gray-600">
            Find us in the heart of Dublin
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center">
                  📍 Location
                </h3>
                <p className="text-gray-600 text-lg">
                  123 Temple Bar<br />
                  Dublin 2, Ireland
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center">
                  🕒 Opening Hours
                </h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Monday - Wednesday</span>
                    <span>5:00 PM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thursday - Saturday</span>
                    <span>5:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>5:00 PM - 9:00 PM</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center">
                  📞 Contact
                </h3>
                <div className="space-y-2 text-gray-600">
                  <p>Phone: +353 1 234 5678</p>
                  <p>Email: hello@achara.ie</p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center">
                  🚇 Getting Here
                </h3>
                <div className="text-gray-600">
                  <p className="mb-2">DART: Tara Street Station (5 min walk)</p>
                  <p className="mb-2">Bus: Multiple routes to Temple Bar</p>
                  <p>Parking: Q-Park Temple Bar nearby</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="text-4xl mb-4">🗺️</div>
                <p className="text-lg">Interactive Map</p>
                <p className="text-sm">Google Maps integration would go here</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-yellow-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold mb-4">Ready to dine with us?</h3>
          <p className="text-gray-600 mb-6">Reserve your table for an unforgettable Thai dining experience</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+35312345678"
              className="bg-yellow-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors duration-300"
            >
              Call Now
            </a>
            <a
              href="/reservations"
              className="border-2 border-yellow-600 text-yellow-600 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-600 hover:text-white transition-all duration-300"
            >
              Book Online
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}