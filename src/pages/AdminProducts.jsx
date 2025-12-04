import { useState } from 'react'
import Modal from '../components/Modal'
import { products as allProducts } from '../data/products'

const AdminProducts = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [products] = useState(
    allProducts.slice(0, 12).map(p => ({
      ...p,
      status: p.stock > 0 ? 'Active' : 'Out of Stock'
    }))
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Manage Products</h1>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary">
          + Add Product
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-lg mr-3 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-semibold">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{product.category}</td>
                  <td className="px-6 py-4 font-semibold text-primary">₦{product.price}</td>
                  <td className="px-6 py-4 text-gray-600">{product.stock}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      product.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800">Edit</button>
                      <button className="text-red-600 hover:text-red-800">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Product">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Product Name</label>
            <input type="text" className="input-field" placeholder="Enter product name" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Category</label>
            <select className="input-field">
              <option>Women</option>
              <option>Men</option>
              <option>Accessories</option>
              <option>Shoes</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Price</label>
              <input type="number" className="input-field" placeholder="0.00" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Stock</label>
              <input type="number" className="input-field" placeholder="0" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Description</label>
            <textarea className="input-field" rows="3" placeholder="Product description"></textarea>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-grow">Add Product</button>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-outline">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default AdminProducts
