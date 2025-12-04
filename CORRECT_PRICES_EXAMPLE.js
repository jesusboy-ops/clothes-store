// CORRECT FORMAT - First 10 products as example
// Copy this pattern for all 60 products in src/data/products.js

export const products = [
  {
    id: 1,
    name: 'Elegant Summer Dress',
    category: 'Women',
    price: 35000,  // ✅ Number, no quotes, no commas
    originalPrice: 50000,  // ✅ Number, no quotes, no commas
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80',
    badge: 'Sale',
    rating: 4.8,
    reviews: 234,
    stock: 15,
    description: 'Beautiful flowing summer dress perfect for any occasion. Made from premium breathable fabric.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Pink', 'Blue', 'Yellow'],
  },
  {
    id: 2,
    name: 'Classic Denim Jacket',
    category: 'Women',
    price: 32000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80',
    badge: 'Popular',
    rating: 4.7,
    reviews: 189,
    stock: 23,
    description: 'Timeless denim jacket that pairs perfectly with any outfit. Durable and stylish.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Light Blue', 'Dark Blue', 'Black'],
  },
  {
    id: 3,
    name: 'Leather Crossbody Bag',
    category: 'Accessories',
    price: 52000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&q=80',
    badge: 'Trending',
    rating: 4.9,
    reviews: 312,
    stock: 8,
    description: 'Premium leather crossbody bag with adjustable strap. Perfect for everyday use.',
    sizes: ['One Size'],
    colors: ['Brown', 'Black', 'Tan'],
  },
  {
    id: 4,
    name: 'White Sneakers',
    category: 'Shoes',
    price: 28000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80',
    rating: 4.6,
    reviews: 445,
    stock: 34,
    description: 'Classic white sneakers for everyday comfort. Versatile and easy to style.',
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: ['White', 'Off-White'],
  },
  {
    id: 5,
    name: 'Casual T-Shirt',
    category: 'Men',
    price: 12000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
    badge: 'New',
    rating: 4.5,
    reviews: 567,
    stock: 56,
    description: 'Comfortable cotton t-shirt perfect for casual wear. Soft and breathable.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Gray', 'Navy', 'Red'],
  },
  {
    id: 6,
    name: 'Slim Fit Jeans',
    category: 'Men',
    price: 36000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80',
    rating: 4.7,
    reviews: 298,
    stock: 42,
    description: 'Modern slim fit jeans with stretch comfort. Perfect fit for any body type.',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Dark Blue', 'Light Blue', 'Black'],
  },
  {
    id: 7,
    name: 'Floral Blouse',
    category: 'Women',
    price: 22000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1564257577-d18b7c1a0f43?w=500&q=80',
    badge: 'New',
    rating: 4.4,
    reviews: 156,
    stock: 28,
    description: 'Elegant floral blouse perfect for office or casual outings. Lightweight and comfortable.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Pink', 'Blue'],
  },
  {
    id: 8,
    name: 'Aviator Sunglasses',
    category: 'Accessories',
    price: 20000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80',
    rating: 4.8,
    reviews: 423,
    stock: 67,
    description: 'Classic aviator sunglasses with UV protection. Stylish and protective.',
    sizes: ['One Size'],
    colors: ['Gold', 'Silver', 'Black'],
  },
  {
    id: 9,
    name: 'Running Shoes',
    category: 'Shoes',
    price: 48000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    badge: 'Popular',
    rating: 4.9,
    reviews: 678,
    stock: 45,
    description: 'High-performance running shoes with excellent cushioning and support.',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'White', 'Red', 'Blue'],
  },
  {
    id: 10,
    name: 'Wool Coat',
    category: 'Women',
    price: 80000,  // ✅ Number
    originalPrice: 120000,  // ✅ Number
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80',
    badge: 'Sale',
    rating: 4.8,
    reviews: 145,
    stock: 12,
    description: 'Luxurious wool coat for cold weather. Elegant and warm.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Camel', 'Black', 'Gray'],
  },
  // Continue this pattern for products 11-60...
]

// KEY POINTS:
// 1. price: 35000  (NOT 'price: '35,000.00')
// 2. No quotes around numbers
// 3. No commas in numbers
// 4. No .00 decimals (JavaScript handles this)
// 5. The formatNaira() function will display as ₦35,000.00 automatically
