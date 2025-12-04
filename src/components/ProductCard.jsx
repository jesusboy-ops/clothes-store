import { Link } from 'react-router-dom'
import { formatNaira } from '../utils/formatCurrency'

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`} className="card overflow-hidden group">
      <div className="relative overflow-hidden bg-gray-200 aspect-square">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {product.badge && (
          <span className="absolute top-2 right-2 bg-[#600018] text-white text-xs font-semibold px-3 py-1 rounded-full z-10">
            {product.badge}
          </span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary transition">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">{formatNaira(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatNaira(product.originalPrice)}
            </span>
          )}
        </div>
        {product.rating && (
          <div className="flex items-center mt-2">
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-gray-300'}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
          </div>
        )}
      </div>
    </Link>
  )
}

export default ProductCard
