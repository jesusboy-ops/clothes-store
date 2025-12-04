import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isAdmin, logout } = useAuth()
  const { getCartCount } = useCart()

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-[#600018]">
            Viva Vogue
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-[#CF4B00] transition font-medium">
              Home
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-[#CF4B00] transition font-medium">
              Shop
            </Link>
            <Link to="/products?category=women" className="text-gray-700 hover:text-[#CF4B00] transition font-medium">
              Women
            </Link>
            <Link to="/products?category=men" className="text-gray-700 hover:text-[#CF4B00] transition font-medium">
              Men
            </Link>
            <Link to="/products?category=accessories" className="text-gray-700 hover:text-[#CF4B00] transition font-medium">
              Accessories
            </Link>
            {isAdmin && (
              <Link to="/admin" className="text-gray-700 hover:text-[#CF4B00] transition font-medium">
                Admin
              </Link>
            )}
            {user && (
              <Link to="/orders" className="text-gray-700 hover:text-[#CF4B00] transition font-medium">
                Orders
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/cart" className="relative text-gray-700 hover:text-primary transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>
            {user ? (
              <>
                <Link to="/profile" className="text-gray-700 hover:text-primary transition">
                  Profile
                </Link>
                <button onClick={logout} className="btn-outline  py-1 px-4">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary transition">
                  Login
                </Link>
                <Link to="/register" className="btn-primary py-1 px-4">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Icons - Cart & Auth */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative text-gray-700 hover:text-primary transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>
            
            {user ? (
              <Link to="/profile" className="text-gray-700 hover:text-primary transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            ) : (
              <Link to="/login" className="text-gray-700 hover:text-primary transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
              </Link>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-3 space-y-3">
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-primary transition font-medium"
            >
              Home
            </Link>
            <Link 
              to="/products" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-primary transition font-medium"
            >
              Shop
            </Link>
            <Link 
              to="/products?category=women" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-primary transition font-medium"
            >
              Women
            </Link>
            <Link 
              to="/products?category=men" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-primary transition font-medium"
            >
              Men
            </Link>
            <Link 
              to="/products?category=accessories" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-primary transition font-medium"
            >
              Accessories
            </Link>
            {isAdmin && (
              <Link 
                to="/admin" 
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-700 hover:text-primary transition font-medium"
              >
                Admin
              </Link>
            )}
            {user && (
              <Link 
                to="/orders" 
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-700 hover:text-primary transition font-medium"
              >
                Orders
              </Link>
            )}
            {user && (
              <button 
                onClick={() => {
                  logout()
                  setIsMenuOpen(false)
                }} 
                className="block w-full text-left text-gray-700 hover:text-primary transition font-medium"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
