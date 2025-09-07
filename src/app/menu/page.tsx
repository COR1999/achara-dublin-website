import { menuData } from '@/data/menuData';
import MenuSection from '@/components/ui/MenuSection';

export default function MenuPage() {
  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-yellow-400">Menu</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover authentic Northern Thai flavors crafted with fresh, locally-sourced ingredients 
            and traditional cooking techniques passed down through generations.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="mb-12 bg-yellow-50 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-center">Menu Legend</h2>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-red-500">🌶️</span>
              <span>Spice Level (1-4)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">🌱</span>
              <span>Vegetarian</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">🌿</span>
              <span>Vegan</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-500">🌾</span>
              <span>Gluten Free</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-500">⭐</span>
              <span>Chef Special</span>
            </div>
          </div>
        </div>

        <div className="space-y-16">
          {menuData.map((section) => (
            <MenuSection key={section.id} section={section} />
          ))}
        </div>

        <div className="mt-16 bg-gray-900 text-white rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold mb-4">Ready to Experience Authentic Thai Cuisine?</h3>
          <p className="text-gray-300 mb-6">
            Book your table now and let us take you on a culinary journey through Northern Thailand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/reservations"
              className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-300"
            >
              Make a Reservation
            </a>
            <a
              href="tel:+35312345678"
              className="border-2 border-yellow-400 text-yellow-400 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              Call to Order
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}