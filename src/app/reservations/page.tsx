import OpenTableWidget from '@/components/ui/OpenTableWidget';

export default function ReservationsPage() {

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Make a <span className="text-yellow-400">Reservation</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Book your table for an unforgettable Northern Thai dining experience. 
            We can&apos;t wait to welcome you to achara.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Reservation Options</h2>
            
            <div className="mb-8 bg-white rounded-lg p-6 shadow-lg border-l-4 border-yellow-400">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                🍽️ Book with OpenTable
              </h3>
              <p className="text-gray-600 mb-4">
                For instant confirmation and easy management of your reservation
              </p>
              <OpenTableWidget 
                restaurantId="your-restaurant-id"
                theme="standard"
                language="en-IE"
                className="w-full"
              />
            </div>
            
            <div className="space-y-6 bg-white rounded-lg p-6 shadow-lg">
              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center">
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
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  📞 Contact Us Directly
                </h3>
                <div className="space-y-2 text-gray-600">
                  <p>Phone: <a href="tel:+35312345678" className="text-yellow-600 hover:underline">+353 1 234 5678</a></p>
                  <p>Email: <a href="mailto:reservations@achara.ie" className="text-yellow-600 hover:underline">reservations@achara.ie</a></p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Important Notes</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Reservations are recommended, especially on weekends</li>
                  <li>• Large groups (8+) please call us directly</li>
                  <li>• Cancellations must be made 2 hours in advance</li>
                  <li>• We hold tables for 15 minutes past reservation time</li>
                  <li>• Special dietary requirements can be accommodated with advance notice</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6">Alternative Booking Methods</h2>
            
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  📞 Call Us Directly
                </h3>
                <p className="text-gray-600 mb-4">
                  Speak with our team for personalized service and special requests
                </p>
                <a
                  href="tel:+35312345678"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300"
                >
                  Call +353 1 234 5678
                </a>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  ✉️ Email Us
                </h3>
                <p className="text-gray-600 mb-4">
                  Send us your reservation details and we&apos;ll confirm availability
                </p>
                <a
                  href="mailto:reservations@achara.ie"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
                >
                  Email Reservations
                </a>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  🏃‍♂️ Walk-ins Welcome
                </h3>
                <p className="text-gray-600 mb-4">
                  We accept walk-ins based on availability, especially during weekdays
                </p>
                <div className="text-sm text-gray-500">
                  <p>• Best times: Monday-Wednesday before 7:00 PM</p>
                  <p>• Weekend walk-ins subject to availability</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}