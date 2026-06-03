// Mock Data for Zepto Clone

const categories = [
    { id: 'c1', name: 'Fresh Vegetables', image: 'https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp' },
    { id: 'c2', name: 'Fresh Fruits', image: 'https://cdn.dummyjson.com/product-images/groceries/apple/1.webp' },
    { id: 'c3', name: 'Dairy & Bread', image: 'https://cdn.dummyjson.com/product-images/groceries/milk/1.webp' },
    { id: 'c4', name: 'Snacks', image: 'https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp' },
    { id: 'c5', name: 'Cold Drinks', image: 'https://cdn.dummyjson.com/product-images/groceries/juice/1.webp' },
    { id: 'c6', name: 'Sweet Tooth', image: 'https://cdn.dummyjson.com/product-images/groceries/ice-cream/1.webp' },
    { id: 'c7', name: 'Atta & Rice', image: 'https://cdn.dummyjson.com/product-images/groceries/rice/1.webp' },
    { id: 'c8', name: 'Meat & Fish', image: 'https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp' }
];

const getIcon = (emoji) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#FFF0F4"/><text y="50%" x="50%" dominant-baseline="central" text-anchor="middle" font-size="60">${emoji}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const products = [
    { id: 'p1', categoryId: 'c1', name: 'Cucumber', weight: '500 g', price: 25, mrp: 35, image: 'https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp', time: '8 MINS' },
    { id: 'p2', categoryId: 'c1', name: 'Green Bell Pepper', weight: '250 g', price: 40, mrp: 55, image: 'https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/1.webp', time: '8 MINS' },
    { id: 'p3', categoryId: 'c1', name: 'Green Chili Pepper', weight: '100 g', price: 15, mrp: 20, image: 'https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/1.webp', time: '8 MINS' },
    { id: 'p4', categoryId: 'c1', name: 'Potatoes', weight: '1 kg', price: 30, mrp: 40, image: 'https://cdn.dummyjson.com/product-images/groceries/potatoes/1.webp', time: '8 MINS' },
    { id: 'p5', categoryId: 'c1', name: 'Red Onions', weight: '1 kg', price: 45, mrp: 60, image: 'https://cdn.dummyjson.com/product-images/groceries/red-onions/1.webp', time: '8 MINS' },

    { id: 'p6', categoryId: 'c2', name: 'Apple', weight: '4 pcs', price: 120, mrp: 150, image: 'https://cdn.dummyjson.com/product-images/groceries/apple/1.webp', time: '10 MINS' },
    { id: 'p7', categoryId: 'c2', name: 'Kiwi', weight: '3 pcs', price: 90, mrp: 120, image: 'https://cdn.dummyjson.com/product-images/groceries/kiwi/1.webp', time: '10 MINS' },
    { id: 'p8', categoryId: 'c2', name: 'Lemon', weight: '200 g', price: 20, mrp: 30, image: 'https://cdn.dummyjson.com/product-images/groceries/lemon/1.webp', time: '10 MINS' },
    { id: 'p9', categoryId: 'c2', name: 'Mulberry', weight: '250 g', price: 150, mrp: 180, image: 'https://cdn.dummyjson.com/product-images/groceries/mulberry/1.webp', time: '10 MINS' },
    { id: 'p10', categoryId: 'c2', name: 'Strawberry', weight: '200 g', price: 110, mrp: 140, image: 'https://cdn.dummyjson.com/product-images/groceries/strawberry/1.webp', time: '10 MINS' },

    { id: 'p11', categoryId: 'c3', name: 'Milk', weight: '1 L', price: 65, mrp: 70, image: 'https://cdn.dummyjson.com/product-images/groceries/milk/1.webp', time: '5 MINS' },
    { id: 'p12', categoryId: 'c3', name: 'Eggs', weight: '6 pcs', price: 50, mrp: 60, image: 'https://cdn.dummyjson.com/product-images/groceries/eggs/1.webp', time: '5 MINS' },

    { id: 'p13', categoryId: 'c4', name: 'Honey Jar', weight: '500 g', price: 250, mrp: 300, image: 'https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp', time: '10 MINS' },

    { id: 'p14', categoryId: 'c5', name: 'Juice', weight: '1 L', price: 99, mrp: 120, image: 'https://cdn.dummyjson.com/product-images/groceries/juice/1.webp', time: '12 MINS' },
    { id: 'p15', categoryId: 'c5', name: 'Soft Drinks', weight: '750 ml', price: 40, mrp: 45, image: 'https://cdn.dummyjson.com/product-images/groceries/soft-drinks/1.webp', time: '12 MINS' },
    { id: 'p16', categoryId: 'c5', name: 'Water', weight: '1 L', price: 20, mrp: 20, image: 'https://cdn.dummyjson.com/product-images/groceries/water/1.webp', time: '12 MINS' },

    { id: 'p17', categoryId: 'c6', name: 'Ice Cream', weight: '500 ml', price: 250, mrp: 300, image: 'https://cdn.dummyjson.com/product-images/groceries/ice-cream/1.webp', time: '15 MINS' },

    { id: 'p18', categoryId: 'c7', name: 'Rice', weight: '5 kg', price: 450, mrp: 550, image: 'https://cdn.dummyjson.com/product-images/groceries/rice/1.webp', time: '20 MINS' },
    { id: 'p19', categoryId: 'c7', name: 'Cooking Oil', weight: '1 L', price: 150, mrp: 180, image: 'https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp', time: '20 MINS' },

    { id: 'p20', categoryId: 'c8', name: 'Beef Steak', weight: '500 g', price: 450, mrp: 500, image: 'https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp', time: '15 MINS' },
    { id: 'p21', categoryId: 'c8', name: 'Chicken Meat', weight: '1 kg', price: 300, mrp: 350, image: 'https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp', time: '15 MINS' },
    { id: 'p22', categoryId: 'c8', name: 'Fish Steak', weight: '500 g', price: 380, mrp: 420, image: 'https://cdn.dummyjson.com/product-images/groceries/fish-steak/1.webp', time: '15 MINS' },
    { id: 'p23', categoryId: 'c8', name: 'Cat Food', weight: '1 kg', price: 200, mrp: 250, image: 'https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp', time: '10 MINS' },
    { id: 'p24', categoryId: 'c8', name: 'Dog Food', weight: '1 kg', price: 220, mrp: 280, image: 'https://cdn.dummyjson.com/product-images/groceries/dog-food/1.webp', time: '10 MINS' },
    { id: 'p25', categoryId: 'c8', name: 'chips', weight: '1 pc', price: 20, mrp: 30, image: 'images/chips.png', time: '10 MINS' }
];

const banners = [
    {
        image: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1200',
        title: 'Super Saver Offers',
        subtitle: 'Get up to 50% OFF on daily essentials',
        btnText: 'Shop Now',
        action: "app.navigate('categories')"
    },
    {
        image: 'https://images.pexels.com/photos/2641886/pexels-photo-2641886.jpeg?auto=compress&cs=tinysrgb&w=1200',
        title: 'Fresh Vegetables',
        subtitle: 'Farm fresh goodness delivered in 10 mins',
        btnText: 'Explore',
        action: "app.navigate('category', 'c1')"
    },
    {
        image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=1200',
        title: 'Midnight Cravings?',
        subtitle: 'Snacks & desserts at your doorstep',
        btnText: 'Order Now',
        action: "app.navigate('category', 'c6')"
    }
];
