const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: 'all', name: 'All Products', icon: '🛍️' },
    { id: 'women', name: 'Women', icon: '👗' },
    { id: 'men', name: 'Men', icon: '👔' },
    { id: 'accessories', name: 'Accessories', icon: '👜' },
    { id: 'shoes', name: 'Shoes', icon: '👟' },
    { id: 'sale', name: 'Sale', icon: '🏷️' },
  ]

  const priceRanges = [
    { id: 'all', label: 'All Prices' },
    { id: '0-50', label: 'Under ₦50' },
    { id: '50-100', label: '₦50 - ₦100' },
    { id: '100-200', label: '₦100 - ₦200' },
    { id: '200+', label: 'Over ₦200' },
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
      <h3 className="text-lg font-bold mb-4 text-gray-900">Filters</h3>
      
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">Categories</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <label key={range.id} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="priceRange"
                className="w-4 h-4 text-primary focus:ring-primary"
              />
              <span className="ml-2 text-gray-700">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">Size</h4>
        <div className="flex flex-wrap gap-2">
          {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
            <button
              key={size}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:border-primary hover:text-primary transition"
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">Color</h4>
        <div className="flex flex-wrap gap-2">
          {['bg-black', 'bg-white', 'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-pink-500', 'bg-purple-500'].map((color, index) => (
            <button
              key={index}
              className={`w-8 h-8 rounded-full ${color} border-2 border-gray-300 hover:border-primary transition`}
            ></button>
          ))}
        </div>
      </div>

      <button className="w-full btn-outline">
        Reset Filters
      </button>
    </div>
  )
}

export default CategoryFilter
