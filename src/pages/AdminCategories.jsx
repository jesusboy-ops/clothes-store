import { useState } from 'react'
import Modal from '../components/Modal'

const AdminCategories = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [categories, setCategories] = useState([
    { id: 1, name: 'Women', products: 145, icon: '👗' },
    { id: 2, name: 'Men', products: 98, icon: '👔' },
    { id: 3, name: 'Accessories', products: 67, icon: '👜' },
    { id: 4, name: 'Shoes', products: 54, icon: '👟' },
  ])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Manage Categories</h1>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary">
          + Add Category
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">{category.icon}</div>
              <h3 className="text-xl font-bold mb-1">{category.name}</h3>
              <p className="text-gray-600">{category.products} products</p>
            </div>
            <div className="flex gap-2">
              <button className="flex-grow btn-outline py-2">Edit</button>
              <button className="flex-grow text-red-600 border-2 border-red-600 hover:bg-red-50 font-semibold py-2 px-4 rounded-lg transition">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Category">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Category Name</label>
            <input type="text" className="input-field" placeholder="Enter category name" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Icon (Emoji)</label>
            <input type="text" className="input-field" placeholder="🛍️" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Description</label>
            <textarea className="input-field" rows="3" placeholder="Category description"></textarea>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-grow">Add Category</button>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-outline">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default AdminCategories
