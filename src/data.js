export const userProfile = {
  name: 'Kasun Perera',
  email: 'kasun.perera@example.com',
  phone: '+94 77 123 4567',
  avatar: 'avatar_user.png',
  defaultAddress: 'No. 25, Temple Road, Nugegoda, Colombo',
};

export const categoriesData = [
  { id: 'cat-all', name: 'All', icon: 'grid-outline' },
  { id: 'cat-veg', name: 'Vegetables', icon: 'leaf-outline', localImage: 'cat_vegetables.png' },
  { id: 'cat-fruit', name: 'Fruits', icon: 'nutrition-outline', localImage: 'cat_fruits.png' },
  { id: 'cat-med', name: 'Medicines', icon: 'medkit-outline', localImage: 'cat_medicines.png' },
  { id: 'cat-util', name: 'Utilities', icon: 'cube-outline', localImage: 'cat_utilities.png' },
];

const store = (id, name, location, fullAddress, distance, hours, discount, rating, image, count) => ({
  id, name, location, fullAddress, distance,
  deliveryTime: `${hours} Hour Delivery`,
  discount, rating, image,
  productsCount: `${count}+ Products`,
});

export const storesData = [
  store('store-lanka', 'Lanka Fresh Mart', 'Nugegoda', 'High Level Road, Nugegoda, Colombo', '3 km', 2, null, 4.8, 'store_lanka.png', 240),
  store('store-yarl', 'Yarl Super City', 'Jaffna', 'Hospital Road, Jaffna', '5 km', 2, '10% off', 4.6, 'store_yarl.png', 180),
  store('store-hill', 'Hill Country Grocers', 'Kandy', 'Peradeniya Road, Kandy', '4 km', 1, null, 4.9, 'store_hill.png', 150),
  store('store-vanni', 'Vanni Food Centre', 'Kilinochchi', 'A9 Road, Kilinochchi', '6 km', 3, '5% off', 4.7, 'store_vanni.png', 210),
];

// Prices are made-up sample values in LKR
const product = (key, name, shelf, weight, price, category) => ({
  id: `p-${key}`, name, shelf, weight, price, category,
  image: `product_${key}.png`,
  inStock: true,
});

export const productsData = [
  product('potato', 'Nuwara Eliya Potato', 'Shelf 1', '500 g', 220, 'Vegetables'),
  product('tomato', 'Farm Fresh Tomato', 'Shelf 1', '1 kg', 480, 'Vegetables'),
  product('spinach', 'Gotukola Bunch', 'Shelf 1', '250 g', 100, 'Vegetables'),
  product('milk', 'Fresh Milk', 'Shelf 2', '1 Litre', 520, 'Dairy'),
  product('maggi', 'Maggi Noodles', 'Shelf 1', 'Pack of 4', 360, 'Utilities'),
  product('apple', 'Red Apple', 'Shelf 3', '4 pcs', 600, 'Fruits'),
  product('onion', 'Big Onion', 'Shelf 2', '1 kg', 320, 'Vegetables'),
  product('banana', 'Ambul Banana', 'Shelf 3', '1 kg', 280, 'Fruits'),
  product('rice', 'Samba Rice', 'Shelf 4', '5 kg', 1350, 'Utilities'),
  product('coconut', 'Coconut', 'Shelf 2', '1 pc', 180, 'Vegetables'),
];

const order = (n, number, storeName, items, date, total, logo) => ({
  id: `ord-${n}`, orderNumber: `ORD-${number}`, storeName,
  itemsSummary: `${items} Items`, date,
  totalPrice: `Rs. ${total}`,
  status: 'Delivered', storeLogo: logo,
});

export const pastOrdersData = [
  order(1, 89420, 'Yarl Super City', '03', '10 Dec', '1,240', 'store_yarl.png'),
  order(2, 87115, 'Vanni Food Centre', '20', '05 Dec', '8,750', 'store_vanni.png'),
  order(3, 84302, 'Lanka Fresh Mart', '03', '30 Nov', '1,980', 'store_lanka.png'),
];

export const deliveryAddresses = [
  { id: 'addr-home', title: 'Address: Home', address: 'No. 25, Temple Road, Nugegoda, Colombo', isDefault: true },
  { id: 'addr-office', title: 'Address: Office', address: 'No. 110, Galle Road, Colombo 03', isDefault: false },
];