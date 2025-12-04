import { Link } from 'react-router-dom'
import { products } from '../data/products'

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Sales', value: '₦45,231', change: '+12.5%', icon: '💰' },
    { label: 'Orders', value: '1,234', change: '+8.2%', icon: '📦' },
    { label: 'Products', value: '567', change: '+3.1%', icon: '🛍️' },
    { label: 'Customers', value: '8,945', change: '+15.3%', icon: '👥' },
  ]

  const recentOrders = [
    { id: 'ORD-123', customer: 'John Doe', total: 249.99, status: 'Pending', product: products[0] },
    { id: 'ORD-124', customer: 'Jane Smith', total: 159.99, status: 'Shipped', product: products[1] },
    { id: 'ORD-125', customer: 'Bob Johnson', total: 89.99, status: 'Delivered', product: products[2] },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-3">
          <Link to="/admin/products" className="btn-primary py-2 px-4">
            Manage Products
          </Link>
          <Link to="/admin/orders" className="btn-outline py-2 px-4">
            View Orders
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">{stat.icon}</span>
              <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
            </div>
            <p className="text-gray-600 text-sm">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden">
                    <img 
                      src={order.product.image} 
                      alt={order.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">{order.id}</p>
                    <p className="text-sm text-gray-600">{order.customer}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">₦{order.total}</p>
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/admin/orders" className="block text-center mt-4 text-primary hover:text-primary/80 font-semibold">
            View All Orders →
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/admin/products" className="block p-4 border rounded-lg hover:border-primary transition">
              <div className="flex items-center">
                <span className="text-2xl mr-3">📦</span>
                <div>
                  <p className="font-semibold">Add New Product</p>
                  <p className="text-sm text-gray-600">Create a new product listing</p>
                </div>
              </div>
            </Link>
            <Link to="/admin/categories" className="block p-4 border rounded-lg hover:border-primary transition">
              <div className="flex items-center">
                <span className="text-2xl mr-3">🏷️</span>
                <div>
                  <p className="font-semibold">Manage Categories</p>
                  <p className="text-sm text-gray-600">Edit product categories</p>
                </div>
              </div>
            </Link>
            <Link to="/admin/orders" className="block p-4 border rounded-lg hover:border-primary transition">
              <div className="flex items-center">
                <span className="text-2xl mr-3">📋</span>
                <div>
                  <p className="font-semibold">Process Orders</p>
                  <p className="text-sm text-gray-600">View and manage orders</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
