import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { 
  Phone,
  Clock,
  CheckCircle,
  Star,
  Wrench,
  Home as HomeIcon,
  Building,
  Paintbrush,
  Hammer,
  ArrowRight
} from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: <Wrench className="h-8 w-8 text-blue-900" />,
      title: "Handyperson Services",
      description: "General maintenance and small repairs to keep your home or business in top shape.",
      features: ["Light Carpentry & Drywall Repairs", "Caulking & Sealing", "Fixture Installations", "Furniture Assembly"]
    },
    {
      icon: <Paintbrush className="h-8 w-8 text-blue-900" />,
      title: "Painting Services",
      description: "Interior and exterior painting with premium materials and finishes",
      features: ["Interior Painting", "Exterior Coating", "Color Consultation", "Surface Preparation"]
    },
    {
      icon: <Star className="h-8 w-8 text-blue-900" />,
      title: "Professional Cleaning",
      description: "Comprehensive cleaning services for common areas and facilities",
      features: ["Deep Cleaning", "Regular Maintenance", "Eco-Friendly Products", "Flexible Scheduling"]
    },
    {
      icon: <Hammer className="h-8 w-8 text-blue-900" />,
      title: "Carpentry Services",
      description: "Custom carpentry and woodwork for all your building needs",
      features: ["Custom Installations", "Repair Services", "Quality Materials", "Precision Work"]
    }
  ]

  const stats = [
    { number: "120+", label: "Services Completed" },
    { number: "12+", label: "Years Experience" },
    { number: "Fast", label: "Response — Call Now" },
    { number: "100%", label: "Satisfaction Rate" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-empire-blue via-blue-800 to-empire-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Professional Building 
                <span className="text-empire-red"> Maintenance</span>
                <br />Services in Boston
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Painting, drywall repairs, light carpentry, handyperson and cleaning for condos and commercial spaces. 
                Reliable service and fair pricing — we’ve got you covered.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  asChild
                  size="lg"
                  variant="red"
                  className="font-semibold px-8 py-4 text-lg"
                >
                  <Link to="/contact">Get Free Estimate</Link>
                </Button>
                <Button 
                  asChild
                  size="lg"
                  className="bg-transparent border border-white text-white hover:bg-white hover:text-empire-blue font-semibold px-8 py-4 text-lg"
                >
                  <a href="tel:7819575684">
                    <Phone className="h-5 w-5 mr-2" />
                    Call Now: (781) 957-5684
                  </a>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-400" />
                  <span>Insured – COI available</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-green-400" />
                  <span>Fast Response</span>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-orange-500 mb-2">{stat.number}</div>
                    <div className="text-blue-100">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Building Maintenance Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Designed specifically for condominiums and commercial properties in Boston & Greater Boston Area
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="text-blue-900 mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    asChild
                    variant="outline" 
                    className="w-full border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white"
                  >
                    <Link to="/services">
                      Learn More
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Empire Corporation?
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Located at 74 Franklin St in Allston, Empire Corporation has been providing comprehensive 
                building maintenance services to the Greater Boston Area for over 12 years. Our commitment 
                to excellence, rapid response times, and transparent communication has made us the trusted 
                partner for property managers and building owners throughout the region.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We specialize in serving condominiums and commercial buildings, understanding the unique 
                challenges that come with maintaining multi-unit properties. Our team of certified 
                professionals is equipped to handle everything from routine maintenance to emergency repairs.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-blue-900 mb-2">{stat.number}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>

              <Button 
                asChild
                size="lg"
                className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8"
              >
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>

            <div className="bg-gray-100 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Commitment</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 mr-3 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Fast Response</h4>
                    <p className="text-gray-600">Same-day or next-day scheduling available</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 mr-3 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Insured & Reliable</h4>
                    <p className="text-gray-600">COI available on request</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 mr-3 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Transparent Communication</h4>
                    <p className="text-gray-600">Clear updates and honest pricing</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 mr-3 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Quality Guarantee</h4>
                    <p className="text-gray-600">100% satisfaction rate with warranty included</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-8 w-8 text-yellow-400 fill-current" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-3xl font-medium mb-8 leading-relaxed">
            "Empire Corporation has been our go-to maintenance partner for over 3 years. 
            Their professionalism, quick response times, and quality work have been exceptional. 
            They truly understand the needs of property management."
          </blockquote>
          <div className="text-lg">
            <div className="font-semibold">Sarah Johnson</div>
            <div className="text-blue-300">Property Manager, Boston Commons Condominiums</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience the Empire Corporation Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get in touch with us today for a free consultation and estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-white text-orange-500 hover:bg-gray-100 font-semibold px-8 py-4 text-lg"
            >
              <a href="tel:7819575684">
                <Phone className="h-5 w-5 mr-2" />
                (781) 957-5684
              </a>
            </Button>
            <Button 
              asChild
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-4 text-lg"
            >
              <Link to="/contact">Get Free Estimate</Link>
            </Button>
          </div>
          <div className="mt-6 text-sm opacity-75">
            Available for Fast Response • We reply within 2 hours
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
