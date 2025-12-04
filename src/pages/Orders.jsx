import { products } from '../data/products'

const Orders = () => {
  const orders = [
    {
      id: 'ORD-001',
      date: '2024-12-01',
      status: 'Delivered',
      total: 249.99,
      items: 3,
      products: [products[0], products[1], products[2]],
    },
    {
      id: 'ORD-002',
      date: '2024-11-28',
      status: 'In Transit',
      total: 159.99,
      items: 2,
      products: [products[3], products[4]],
    },
    {
      id: 'ORD-003',
      date: '2024-11-25',
      status: 'Processing',
      total: 89.99,
      items: 1,
      products: [products[5]],
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800'
      case 'In Transit':
        return 'bg-blue-100 text-blue-800'
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold">Order {order.id}</h3>
                <p className="text-sm text-gray-600">Placed on {order.date}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-3">Products</p>
              <div className="flex gap-2 mb-4">
                {order.products.map((product, idx) => (
                  <div key={idx} className="w-16 h-16 rounded-lg overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Items</p>
                <p className="font-semibold">{order.items} products</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="font-semibold text-primary">₦{order.total}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Payment</p>
                <p className="font-semibold">Credit Card</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="btn-primary py-2 px-4">View Details</button>
              <button className="btn-outline py-2 px-4">Track Order</button>
            </div>
          </div>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="text-center py-16">
          <svg className="w-24 h-24 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h2 className="text-2xl font-bold mb-4">No orders yet</h2>
          <p className="text-gray-600 mb-8">Start shopping to see your orders here!</p>
        </div>
      )}
    </div>
  )
}

export default Orders
