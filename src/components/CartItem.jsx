import { useCart } from '../context/CartContext'
import { formatNaira, parsePrice } from '../utils/formatCurrency'

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md">
      <div className="w-24 h-24 rounded-lg flex-shrink-0 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-grow">
        <h3 className="font-semibold text-gray-900">{item.name}</h3>
        <p className="text-sm text-gray-600">
          Size: {item.size} | Color: {item.color}
        </p>
        <p className="text-lg font-bold text-primary mt-1">{formatNaira(item.price)}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
          className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-100 transition"
        >
          -
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
          className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-100 transition"
        >
          +
        </button>
      </div>

      <div className="text-right">
        <p className="font-bold text-gray-900 mb-2">
          {formatNaira(parsePrice(item.price) * item.quantity)}
        </p>
        <button
          onClick={() => removeFromCart(item.id, item.size, item.color)}
          className="text-red-500 hover:text-red-700 text-sm transition"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default CartItem
