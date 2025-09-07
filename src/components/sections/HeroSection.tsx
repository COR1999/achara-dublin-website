import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/achara-hero.jpg'), url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiB2aWV3Qm94PSIwIDAgMTkyMCAxMDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzJGMUIxNDtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSI1MCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM4QjQ1MTM7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I0RCQjQyQztzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiBmaWxsPSJ1cmwoI2dyYWQpIi8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjMwMCIgcj0iNDAiIGZpbGw9IiNGRkJGMDAiIGZpbGwtb3BhY2l0eT0iMC4zIi8+CjxjaXJjbGUgY3g9IjgwMCIgY3k9IjIwMCIgcj0iMzAiIGZpbGw9IiNGRkJGMDAiIGZpbGwtb3BhY2l0eT0iMC4yIi8+CjxjaXJjbGUgY3g9IjE1MDAiIGN5PSI1MDAiIHI9IjUwIiBmaWxsPSIjRkZCRjAwIiBmaWxsLW9wYWNpdHk9IjAuNCIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSI4MDAiIHI9IjM1IiBmaWxsPSIjRkZCRjAwIiBmaWxsLW9wYWNpdHk9IjAuMyIvPgo8Y2lyY2xlIGN4PSIxMjAwIiBjeT0iOTAwIiByPSI0NSIgZmlsbD0iI0ZGQkYwMCIgZmlsbC1vcGFjaXR5PSIwLjIiLz4KPHRleHQgeD0iOTYwIiB5PSI1NDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNGN0U2ODQiIGZpbGwtb3BhY2l0eT0iMC43IiBmb250LXNpemU9IjQ4IiBmb250LWZhbWlseT0iQXJpYWwiPkF1dGhlbnRpYyBUaGFpIEN1aXNpbmU8L3RleHQ+Cjwvc3ZnPgo=')"
        }}
      />
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Authentic Northern
          <br />
          <span className="text-yellow-400">Thai Cuisine</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed">
          Experience the bold flavors of Thailand with our modern take on traditional dishes, 
          featuring fresh local ingredients and time-honored techniques.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/reservations"
            className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold rounded-lg hover:bg-yellow-300 transition-colors duration-300"
          >
            Book with OpenTable
          </Link>
          <Link 
            href="/menu"
            className="border-2 border-white text-white px-8 py-4 text-lg font-semibold rounded-lg hover:bg-white hover:text-black transition-all duration-300"
          >
            View Menu
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold">2024</div>
            <div className="text-sm text-gray-300">Restaurant of the Year</div>
          </div>
          <div>
            <div className="text-3xl font-bold">5★</div>
            <div className="text-sm text-gray-300">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold">10+</div>
            <div className="text-sm text-gray-300">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl font-bold">100%</div>
            <div className="text-sm text-gray-300">Fresh Ingredients</div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}