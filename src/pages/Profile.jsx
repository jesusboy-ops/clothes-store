import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    navigate('/login')
    return null
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4"></div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
            </div>
            <nav className="space-y-2">
              <button className="w-full text-left px-4 py-2 bg-primary text-white rounded-lg">
                Profile
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition">
                Orders
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition">
                Wishlist
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg transition">
                Settings
              </button>
              <button
                onClick={logout}
                className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                Logout
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-6">Personal Information</h2>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">First Name</label>
                  <input type="text" defaultValue="John" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Last Name</label>
                  <input type="text" defaultValue="Doe" className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input type="email" defaultValue={user.email} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone</label>
                <input type="tel" placeholder="+1 (555) 123-4567" className="input-field" />
              </div>
              <button type="submit" className="btn-primary">
                Save Changes
              </button>
            </form>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Address</label>
                <input type="text" placeholder="123 Main St" className="input-field" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">City</label>
                  <input type="text" placeholder="New York" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Postal Code</label>
                  <input type="text" placeholder="10001" className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Country</label>
                <select className="input-field">
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                </select>
              </div>
              <button type="submit" className="btn-primary">
                Save Address
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
