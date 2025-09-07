import Link from 'next/link';

export default function MenuPreview() {
  const featuredDishes = [
    {
      name: 'Grilled Lemongrass Chicken',
      description: 'Tender chicken marinated in lemongrass, galangal, and Thai herbs, grilled over charcoal',
      price: '€24',
      category: 'Mains',
    },
    {
      name: 'Northern Thai Larb',
      description: 'Traditional minced pork salad with fresh herbs, roasted rice, and lime dressing',
      price: '€16',
      category: 'Starters',
    },
    {
      name: 'Tom Yum Goong',
      description: 'Spicy and sour prawn soup with mushrooms, tomatoes, and aromatic herbs',
      price: '€18',
      category: 'Soups',
    },
    {
      name: 'Mango Sticky Rice',
      description: 'Sweet coconut rice served with fresh mango and coconut cream',
      price: '€12',
      category: 'Desserts',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Signature <span className="text-yellow-600">Dishes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our chef&apos;s carefully curated selection of authentic Northern Thai specialties
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredDishes.map((dish, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-gray-900">{dish.name}</h3>
                <span className="text-xl font-bold text-yellow-600">{dish.price}</span>
              </div>
              <p className="text-gray-600 mb-3">{dish.description}</p>
              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">
                {dish.category}
              </span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/menu"
            className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}