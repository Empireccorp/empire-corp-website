import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import {
  CheckCircle,
  Phone,
  Home as HomeIcon,
  Building,
  Droplets,
  Paintbrush,
  Hammer,
  Wind,
  Wrench,
  ArrowRight,
  Clock,
  Shield,
  Award,
  LayoutGrid
} from 'lucide-react'

const AllServices = () => {
  const services = [
    {
      icon: <HomeIcon className="h-12 w-12" />,
      title: "Roofing Services",
      description: "Complete roof installation, repair, and maintenance for all types of buildings.",
      features: [
        "Emergency Roof Repairs",
        "New Roof Installations",
        "Preventive Maintenance Programs",
        "Roof Inspections",
        "Gutter Installation & Repair",
        "Skylight Installation",
        "Warranty Included on All Work"
      ],
      image: "/src/assets/empire_commercial_roofing_9x16.png"
    },
    {
      icon: <Wind className="h-12 w-12" />,
      title: "HVAC Systems",
      description: "Professional heating, ventilation, and air conditioning services for optimal comfort and energy efficiency in your building.",
      features: [
        "HVAC System Installation",
        "Regular Maintenance & Tune-ups",
        "Energy Efficiency Upgrades",
        "24/7 Emergency Support",
        "Ductwork Installation & Repair",
        "Air Quality Improvement",
        "Commercial & Residential Service"
      ],
      image: "/src/assets/empire_commercial_hvac_9x16.png"
    },
    {
      icon: <Droplets className="h-12 w-12" />,
      title: "Plumbing Services",
      description: "Expert plumbing solutions for residential and commercial properties.",
      features: [
        "Emergency Plumbing Response",
        "Pipe Installation & Repair",
        "Leak Detection & Repair",
        "Water System Maintenance",
        "Drain Cleaning Services",
        "Fixture Installation",
        "Water Heater Services"
      ],
      image: "/src/assets/empire_commercial_plumbing.png"
    },
    {
      icon: <Paintbrush className="h-12 w-12" />,
      title: "Painting Services",
      description: "Interior and exterior painting with premium materials and professional finishes.",
      features: [
        "Interior Painting",
        "Exterior Painting & Coating",
        "Color Consultation",
        "Surface Preparation",
        "Pressure Washing",
        "Staining & Sealing"
      ],
      image: "/src/assets/empire_exterior_painting_corrected_9x16.png"
    },
    {
      icon: <Wrench className="h-12 w-12" />,
      title: "Professional Cleaning",
      description: "Deep cleaning and regular maintenance for common areas and interiors.",
      features: [
        "Floor care",
        "Lobby & Restroom Sanitization",
        "Window Cleaning",
        "Post-construction Cleanup"
      ],
      image: "/src/assets/empire_facility_cleaning_9x16.png"
    },
    {
      icon: <Hammer className="h-12 w-12" />,
      title: "Carpentry Services",
      description: "Custom carpentry for kitchens, living spaces and condo renovations.",
      features: [
        "Trim & Finish",
        "Drywall & Framing",
        "Closets & Cabinets",
        "General Wood Repairs"
      ],
      image: "/src/assets/empire_commercial_carpentry_new_9x16.png"
    },
    {
      icon: <LayoutGrid className="h-12 w-12" />,
      title: "Flooring Solutions",
      description: "Installation and repair of all types of flooring for residential units.",
      features: [
        "Hardwood, Tile, Laminate",
        "Installation & Refinishing",
        "Maintenance Programs",
        "Moisture Barrier Systems"
      ],
      image: "/src/assets/empire_flooring_solutions_new_9x16.png"
    },
    {
      icon: <Building className="h-12 w-12" />,
      title: "General Maintenance",
      description: "Comprehensive maintenance solutions for condos and apartment buildings.",
      features: [
        "Preventive Maintenance",
        "On-call Repairs",
        "System Checks",
        "Year-round Support"
      ],
      image: "/src/assets/empire_general_maintenance_9x16.png"
    }
  ]

  const benefits = [
    {
      icon: <Clock className="h-8 w-8" />,
      title: "24/7 Emergency Service",
      description: "Round-the-clock availability for urgent repairs and maintenance needs."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Licensed & Insured",
      description: "Fully licensed and insured for your protection and peace of mind."
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Quality Guarantee",
      description: "100% satisfaction guarantee on all work with warranty included."
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Certified Professionals",
      description: "Experienced and certified technicians for all service areas."
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="text-orange-500">Services</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
            Comprehensive building maintenance solutions designed specifically for condominiums and commercial properties in Boston & Greater Boston Area.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 text-lg">
              <Link to="/contact">Get Free Estimate</Link>
            </Button>
            <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-100 border border-white font-semibold px-8 py-4 text-lg">
              <a href="tel:7819575684">
                <Phone className="h-5 w-5 mr-2" />
                Emergency: (781) 957-5684
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {service.image && (
                    <div className="aspect-w-1 aspect-h-1">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-64 md:h-full object-cover"
                      />
                    </div>
                  )}
                  <CardContent className={`p-8 ${!service.image ? 'md:col-span-2' : ''}`}>
                    <div className="text-blue-900 mb-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="w-full bg-blue-900 hover:bg-blue-800 text-white">
                      <Link to="/contact">
                        Get Quote
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AllServices
