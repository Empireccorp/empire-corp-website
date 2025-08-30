import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from './ui/button'
import { Phone, X, MessageSquare } from 'lucide-react'

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000) // Show after 3 seconds

    return () => clearTimeout(timer)
  }, [])

  const handleMinimize = () => {
    setIsMinimized(true)
    // Show again after 30 seconds
    setTimeout(() => {
      setIsMinimized(false)
    }, 30000)
  }

  if (!isVisible || isMinimized) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm">
      {/* Desktop Version */}
      <div className="hidden md:block bg-white rounded-lg shadow-2xl border-2 border-empire-red p-4 animate-bounce">
        <div className="flex justify-between items-start mb-3">
          <div className="text-sm font-semibold text-empire-gray">Need Help?</div>
          <button 
            onClick={handleMinimize}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="text-xs text-empire-gray mb-3">
          Get a free estimate in 2 hours!
        </div>
        <div className="space-y-2">
          <Button 
            asChild
            size="sm"
            variant="red"
            className="w-full text-xs"
          >
            <a href="tel:7819575684">
              <Phone className="h-3 w-3 mr-1" />
              Call Now
            </a>
          </Button>
          <Button 
            asChild
            variant="outline"
            size="sm"
            className="w-full border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white text-xs"
          >
            <Link to="/contact">
              <MessageSquare className="h-3 w-3 mr-1" />
              Get Quote
            </Link>
          </Button>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="md:hidden bg-orange-500 text-white rounded-full p-3 shadow-lg animate-pulse">
        <a href="tel:7819575684" className="flex items-center justify-center">
          <Phone className="h-6 w-6" />
        </a>
      </div>
    </div>
  )
}

export default FloatingCTA

