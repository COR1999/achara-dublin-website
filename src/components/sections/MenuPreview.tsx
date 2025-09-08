import Link from 'next/link';

export default function MenuPreview() {
  const featuredDishes = [
    {
      name: 'Abercorn Farm Red Kale Fritters',
      description: 'Crispy red kale fritters with fermented chilli glaze from local Abercorn Farm',
      price: '€8',
      category: 'Smaller Plates',
    },
    {
      name: 'Chicken Wings',
      description: 'Chili fish sauce caramel chicken wings, perfectly grilled with authentic Thai flavours',
      price: '€11',
      category: 'Smaller Plates',
    },
    {
      name: 'Whole Chargrilled Seabass',
      description: 'Grilled Glenmar Seabass served with nam jim seafood sauce',
      price: '€25',
      category: 'Larger Plates',
    },
    {
      name: 'Wagyu Basil Chilli Beef Krapao',
      description: 'Stir fry of McLoughlins wagyu beef mince, thai basil, chili and green beans, served with bubbly egg',
      price: '€18',
      category: 'Larger Plates',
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