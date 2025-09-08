'use client';

import { useState } from 'react';

export default function MenuPage() {
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);

  const openMenuModal = (menuType: string) => {
    setSelectedMenu(menuType);
  };

  const closeMenuModal = () => {
    setSelectedMenu(null);
  };

  const getMenuPdf = (menuType: string) => {
    const menuPaths = {
      dinner: '/menus/acharaDinner.pdf',
      lunch: '/menus/acharaLunch.pdf',
      earlybird: '/menus/acharaEarlybird.pdf',
      setmenu: '/menus/acharaSetMenu.png',
      wine: '/menus/wineList.pdf',
    };
    return menuPaths[menuType as keyof typeof menuPaths];
  };

  const isImageFile = (menuType: string) => {
    return menuType === 'setmenu';
  };

  const getMenuTitle = (menuType: string) => {
    const titles = {
      dinner: 'Dinner Menu',
      lunch: 'Lunch Menu', 
      earlybird: 'Early Bird Menu',
      setmenu: 'Set Menu',
      wine: 'Wine List',
    };
    return titles[menuType as keyof typeof titles];
  };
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
        <div className="mb-12">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-center">Our Full Menus</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <button
                onClick={() => openMenuModal('dinner')}
                className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center hover:border-yellow-400 hover:shadow-md transition-all duration-300 group"
              >
                <div className="text-2xl mb-2">🍽️</div>
                <div className="text-sm font-medium text-gray-700 group-hover:text-yellow-600">Dinner Menu</div>
              </button>
              <button
                onClick={() => openMenuModal('lunch')}
                className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center hover:border-yellow-400 hover:shadow-md transition-all duration-300 group"
              >
                <div className="text-2xl mb-2">🌅</div>
                <div className="text-sm font-medium text-gray-700 group-hover:text-yellow-600">Lunch Menu</div>
              </button>
              <button
                onClick={() => openMenuModal('earlybird')}
                className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center hover:border-yellow-400 hover:shadow-md transition-all duration-300 group"
              >
                <div className="text-2xl mb-2">🌇</div>
                <div className="text-sm font-medium text-gray-700 group-hover:text-yellow-600">Early Bird</div>
              </button>
              <button
                onClick={() => openMenuModal('setmenu')}
                className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center hover:border-yellow-400 hover:shadow-md transition-all duration-300 group"
              >
                <div className="text-2xl mb-2">🍱</div>
                <div className="text-sm font-medium text-gray-700 group-hover:text-yellow-600">Set Menu</div>
              </button>
              <button
                onClick={() => openMenuModal('wine')}
                className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center hover:border-yellow-400 hover:shadow-md transition-all duration-300 group"
              >
                <div className="text-2xl mb-2">🍷</div>
                <div className="text-sm font-medium text-gray-700 group-hover:text-yellow-600">Wine List</div>
              </button>
            </div>
          </div>
        </div>

        {/* PDF Viewer Section */}
        {selectedMenu && (
          <div className="mb-16">
            <div className="bg-white border rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b">
                <h3 className="text-xl font-semibold text-center">{getMenuTitle(selectedMenu)}</h3>
              </div>
              <div className="p-6">
                {isImageFile(selectedMenu) ? (
                  <img
                    src={getMenuPdf(selectedMenu)}
                    alt={getMenuTitle(selectedMenu)}
                    className="w-full max-w-2xl mx-auto rounded shadow-lg"
                  />
                ) : (
                  <iframe
                    src={getMenuPdf(selectedMenu)}
                    className="w-full h-[800px] border-0 rounded"
                    title={getMenuTitle(selectedMenu)}
                  />
                )}
              </div>
            </div>
          </div>
        )}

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
          </div>
        </div>
      </div>

    </div>
  );
}