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
    description: 'Begin your culinary journey with authentic Northern Thai appetizers',
    items: [
      {
        id: 'wagyu-basil',
        name: 'Wagyu Basil Chilli Beef Krapao',
        description: 'Premium wagyu beef with holy basil, chillies, and aromatic Thai spices',
        price: '€18',
        spiceLevel: 3,
        isChefSpecial: true,
      },
      {
        id: 'xo-mushroom-larb',
        name: 'XO Mushroom Larb',
        description: 'Savoury mushroom larb with XO sauce, herbs, and toasted rice',
        price: '€15',
        spiceLevel: 2,
        isVegetarian: true,
      },
      {
        id: 'fish-cakes',
        name: 'Thai Fish Cakes',
        description: 'Traditional fish cakes served with sweet chilli sauce',
        price: '€14',
        spiceLevel: 1,
      },
      {
        id: 'mushroom-salad',
        name: 'Mushroom Salad',
        description: 'Fresh mushroom salad with Thai herbs and lime dressing',
        price: '€13',
        isVegetarian: true,
        isVegan: true,
      },
    ],
  },
  {
    id: 'soups',
    name: 'Soups',
    description: 'Aromatic and soul-warming traditional Thai soups',
    items: [
      {
        id: 'tom-yum',
        name: 'Tom Yum Goong',
        description: 'Classic spicy and sour prawn soup with mushrooms and fresh herbs',
        price: '€16',
        spiceLevel: 4,
        isGlutenFree: true,
      },
      {
        id: 'tom-kha',
        name: 'Tom Kha Gai',
        description: 'Creamy coconut chicken soup with galangal and lime leaves',
        price: '€15',
        spiceLevel: 1,
        isGlutenFree: true,
      },
    ],
  },
  {
    id: 'mains',
    name: 'Main Courses',
    description: 'Signature dishes showcasing authentic Northern Thai cuisine',
    items: [
      {
        id: 'wagyu-short-ribs',
        name: 'Chargrilled Wagyu Beef Short Ribs',
        description: 'Premium wagyu short ribs grilled to perfection with Thai herbs',
        price: '€22',
        spiceLevel: 2,
        isGlutenFree: true,
        isChefSpecial: true,
      },
      {
        id: 'pork-belly-curry',
        name: 'Northern Thai Pork Belly Curry',
        description: 'Slow-cooked pork belly in authentic Northern Thai curry paste',
        price: '€20',
        spiceLevel: 3,
        isGlutenFree: true,
      },
      {
        id: 'green-curry',
        name: 'Green Curry',
        description: 'Traditional green curry with choice of chicken or vegetables',
        price: '€18',
        spiceLevel: 4,
        isGlutenFree: true,
      },
      {
        id: 'pad-thai',
        name: 'Pad Thai',
        description: 'Classic stir-fried rice noodles with tamarind and peanuts',
        price: '€17',
        spiceLevel: 1,
      },
      {
        id: 'massaman-curry',
        name: 'Massaman Curry',
        description: 'Rich and aromatic curry with potatoes and roasted peanuts',
        price: '€19',
        spiceLevel: 2,
        isGlutenFree: true,
      },
    ],
  },
  {
    id: 'seafood',
    name: 'Seafood',
    description: 'Fresh catches prepared with authentic Thai flavours',
    items: [
      {
        id: 'whole-sea-bass',
        name: 'Whole Sea Bass',
        description: 'Fresh whole sea bass steamed or fried with Thai herbs and sauces',
        price: '€28',
        spiceLevel: 2,
        isGlutenFree: true,
        isChefSpecial: true,
      },
      {
        id: 'prawns-garlic',
        name: 'Prawns with Garlic & Pepper',
        description: 'Fresh prawns wok-fried with garlic, pepper, and coriander',
        price: '€24',
        spiceLevel: 1,
        isGlutenFree: true,
      },
    ],
  },
  {
    id: 'vegetarian',
    name: 'Vegetarian',
    description: 'Plant-based dishes full of authentic Thai flavours',
    items: [
      {
        id: 'tofu-curry',
        name: 'Tofu Green Curry',
        description: 'Silky tofu in fragrant green curry with Thai vegetables',
        price: '€16',
        spiceLevel: 3,
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: true,
      },
      {
        id: 'vegetable-pad-thai',
        name: 'Vegetable Pad Thai',
        description: 'Rice noodles stir-fried with mixed vegetables and tofu',
        price: '€15',
        spiceLevel: 1,
        isVegetarian: true,
        isVegan: true,
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    description: 'Traditional Thai sweets to complete your dining experience',
    items: [
      {
        id: 'mango-sticky-rice',
        name: 'Mango Sticky Rice',
        description: 'Classic Thai dessert with sweet coconut rice and fresh mango',
        price: '€10',
        isVegetarian: true,
        isVegan: true,
      },
      {
        id: 'coconut-ice-cream',
        name: 'Coconut Ice Cream',
        description: 'Homemade coconut ice cream with roasted peanuts',
        price: '€8',
        isVegetarian: true,
      },
      {
        id: 'thai-custard',
        name: 'Thai Custard Tart',
        description: 'Traditional custard tart with palm sugar and coconut',
        price: '€9',
        isVegetarian: true,
      },
    ],
  },
];