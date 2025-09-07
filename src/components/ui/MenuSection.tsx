import { MenuSection as MenuSectionType } from '@/data/menuData';

interface MenuSectionProps {
  section: MenuSectionType;
}

export default function MenuSection({ section }: MenuSectionProps) {
  const getSpiceIcons = (level: number) => {
    return '🌶️'.repeat(level);
  };

  return (
    <section className="mb-16">
      <div className="border-b-2 border-gray-200 pb-4 mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{section.name}</h2>
        <p className="text-gray-600 text-lg">{section.description}</p>
      </div>

      <div className="grid gap-6">
        {section.items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-100 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                  <div className="flex gap-1">
                    {item.isChefSpecial && (
                      <span className="text-yellow-500" title="Chef Special">⭐</span>
                    )}
                    {item.isVegetarian && (
                      <span className="text-green-500" title="Vegetarian">🌱</span>
                    )}
                    {item.isVegan && (
                      <span className="text-green-600" title="Vegan">🌿</span>
                    )}
                    {item.isGlutenFree && (
                      <span className="text-blue-500" title="Gluten Free">🌾</span>
                    )}
                    {item.spiceLevel && (
                      <span className="text-red-500" title={`Spice Level: ${item.spiceLevel}/4`}>
                        {getSpiceIcons(item.spiceLevel)}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
              <div className="ml-6">
                <span className="text-2xl font-bold text-yellow-600">{item.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}