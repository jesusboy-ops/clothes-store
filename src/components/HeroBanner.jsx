import { Link } from 'react-router-dom'
import image from '../assets/50-fox-at0ftAP3lOQ-unsplash.jpg'
const HeroBanner = () => {
  return (
    <div className="relative text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={image} 
          alt="Fashion Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Discover Your Style
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8">
            Explore our curated collection of fashion-forward clothing and accessories. 
            Elevate your wardrobe with timeless pieces.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/products" className="bg-white text-[black] hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl">
              Shop Now
            </Link>
            <Link to="/products?category=new" className="bg-[#600018] hover:bg-accent/90 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl">
              New Arrivals
            </Link>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB"/>
        </svg>
      </div>
    </div>
  )
}

export default HeroBanner
