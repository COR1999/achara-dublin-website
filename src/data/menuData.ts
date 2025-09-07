export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  spiceLevel?: number;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isChefSpecial?: boolean;
}

export interface MenuSection {
  id: string;
  name: string;
  description: string;
  items: MenuItem[];
}

export const menuData: MenuSection[] = [
  {
    id: 'starters',
    name: 'Starters',
    description: 'Begin your journey with these authentic Thai appetizers',
    items: [
      {
        id: 'larb',
        name: 'Northern Thai Larb',
        description: 'Traditional minced pork salad with fresh herbs, roasted rice, and lime dressing',
        price: '€16',
        spiceLevel: 3,
        isChefSpecial: true,
      },
      {
        id: 'papaya-salad',
        name: 'Som Tam (Papaya Salad)',
        description: 'Shredded green papaya with tomatoes, green beans, and peanuts in lime dressing',
        price: '€14',
        spiceLevel: 4,
        isVegetarian: true,
        isVegan: true,
      },
      {
        id: 'spring-rolls',
        name: 'Fresh Spring Rolls',
        description: 'Rice paper rolls with fresh vegetables, herbs, and choice of prawns or tofu',
        price: '€12',
        isVegetarian: true,
      },
      {
        id: 'satay',
        name: 'Chicken Satay',
        description: 'Grilled marinated chicken skewers with peanut sauce and cucumber relish',
        price: '€15',
        isGlutenFree: true,
      },
    ],
  },
  {
    id: 'soups',
    name: 'Soups',
    description: 'Aromatic and flavorful traditional Thai soups',
    items: [
      {
        id: 'tom-yum',
        name: 'Tom Yum Goong',
        description: 'Spicy and sour prawn soup with mushrooms, tomatoes, and aromatic herbs',
        price: '€18',
        spiceLevel: 4,
        isGlutenFree: true,
      },
      {
        id: 'tom-kha',
        name: 'Tom Kha Gai',
        description: 'Creamy coconut chicken soup with galangal, lime leaves, and mushrooms',
        price: '€17',
        spiceLevel: 1,
        isGlutenFree: true,
      },
      {
        id: 'vegetable-soup',
        name: 'Thai Vegetable Soup',
        description: 'Clear broth with seasonal vegetables and tofu',
        price: '€14',
        isVegetarian: true,
        isVegan: true,
      },
    ],
  },
  {
    id: 'mains',
    name: 'Main Courses',
    description: 'Signature dishes showcasing the best of Northern Thai cuisine',
    items: [
      {
        id: 'lemongrass-chicken',
        name: 'Grilled Lemongrass Chicken',
        description: 'Tender chicken marinated in lemongrass, galangal, and Thai herbs, grilled over charcoal',
        price: '€24',
        spiceLevel: 2,
        isGlutenFree: true,
        isChefSpecial: true,
      },
      {
        id: 'beef-massaman',
        name: 'Massaman Beef Curry',
        description: 'Slow-cooked beef in rich massaman curry with potatoes and peanuts',
        price: '€26',
        spiceLevel: 2,
        isGlutenFree: true,
      },
      {
        id: 'pad-thai',
        name: 'Pad Thai',
        description: 'Stir-fried rice noodles with prawns, tofu, bean sprouts, and tamarind sauce',
        price: '€20',
        spiceLevel: 1,
      },
      {
        id: 'green-curry',
        name: 'Green Curry',
        description: 'Traditional green curry with choice of chicken, beef, or vegetables',
        price: '€22',
        spiceLevel: 4,
        isGlutenFree: true,
      },
      {
        id: 'fish-curry',
        name: 'Northern Thai Fish Curry',
        description: 'Fresh fish in aromatic curry with vegetables and Thai herbs',
        price: '€28',
        spiceLevel: 3,
        isGlutenFree: true,
        isChefSpecial: true,
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    description: 'Traditional Thai sweets to complete your meal',
    items: [
      {
        id: 'mango-sticky-rice',
        name: 'Mango Sticky Rice',
        description: 'Sweet coconut rice served with fresh mango and coconut cream',
        price: '€12',
        isVegetarian: true,
        isVegan: true,
      },
      {
        id: 'coconut-ice-cream',
        name: 'Coconut Ice Cream',
        description: 'Homemade coconut ice cream with toasted coconut flakes and peanuts',
        price: '€10',
        isVegetarian: true,
      },
      {
        id: 'thai-custard',
        name: 'Thai Custard Tart',
        description: 'Traditional custard tart with coconut and palm sugar',
        price: '€11',
        isVegetarian: true,
      },
    ],
  },
  {
    id: 'drinks',
    name: 'Beverages',
    description: 'Refresh with our selection of Thai-inspired drinks',
    items: [
      {
        id: 'thai-iced-tea',
        name: 'Thai Iced Tea',
        description: 'Traditional sweet tea with condensed milk and spices',
        price: '€6',
        isVegetarian: true,
      },
      {
        id: 'lemongrass-tea',
        name: 'Fresh Lemongrass Tea',
        description: 'Hot herbal tea made with fresh lemongrass',
        price: '€5',
        isVegetarian: true,
        isVegan: true,
      },
      {
        id: 'coconut-water',
        name: 'Fresh Coconut Water',
        description: 'Refreshing natural coconut water served chilled',
        price: '€7',
        isVegetarian: true,
        isVegan: true,
      },
      {
        id: 'mango-lassi',
        name: 'Mango Lassi',
        description: 'Creamy yogurt drink blended with fresh mango',
        price: '€8',
        isVegetarian: true,
      },
    ],
  },
];