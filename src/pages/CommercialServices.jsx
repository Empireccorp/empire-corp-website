// src/pages/CommercialServices.jsx
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import {
  CheckCircle,
  Phone,
  Paintbrush,
  Hammer,
  Wrench,
  Star,
  ArrowRight
} from 'lucide-react'

const CommercialServices = () => {
  const services = [
    {
      icon: <Wrench className="h-12 w-12 text-blue-900" />,
      title: 'Handyperson Services',
      description:
        'Small repairs and general maintenance for offices, retail and commercial spaces. Ideal for punch lists and quick fixes without disrupting operations.',
      features: [
        'Minor plumbing fixes (leaks, traps, faucets)',
        'Caulking & sealing (kitchen/bath, sinks, tubs)',
        'Light carpentry & drywall patch/repair',
        'Door hardware, hinges & lock adjustments',
        'Fixture installs (shelves, blinds, TV brackets, mirrors)',
        'Appliance hookups (non-gas) & trim adjustments'
      ],
      image: '/src/assets/empire_general_maintenance_9x16.png'
    },
    {
      icon: <Paintbrush className="h-12 w-12 text-blue-900" />,
      title: 'Commercial Painting',
      description:
        'Professional painting for commercial interiors and exteriors with minimal disruption to your business.',
      features: [
        'Office interior painting',
        'Commercial exterior coating',
        'Warehouse & facility painting',
        'Specialty commercial finishes',
        'Minimal business disruption',
        'After-hours scheduling available'
      ],
      image: '/src/assets/empire_commercial_painting_9x16.png'
    },
    {
      icon: <Star className="h-12 w-12 text-blue-900" />,
      title: 'Facility Cleaning',
      description:
        'Recurring or one-off professional cleaning for commercial buildings and office spaces.',
      features: [
        'Office building cleaning',
        'Lobby & common area maintenance',
        'Restroom sanitization',
        'Floor care & maintenance',
        'Window cleaning services',
        'Post-construction cleanup'
      ],
      image: '/src/assets/empire_facility_cleaning_9x16.png'
    },
    {
      icon: <Hammer className="h-12 w-12 text-blue-900" />,
      title: 'Commercial Carpentry',
      description:
        'Custom carpentry and construction services tailored for commercial properties.',
      features: [
        'Office renovations',
        'Framing and drywall',
        'Custom cabinetry',
        'Trim and finish work',
        'Commercial repairs',
        'Build-out services'
      ],
      image: '/src/assets/empire_commercial_carpentry_new_9x16.png'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="text-orange-500">Commercial Services</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
            Tailored services for commercial properties, offices and facilities — delivered with professional care and precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 text-lg"
            >
              <Link to="/contact">Get Free Estimate</Link>
            </Button>

            <Button
              asChild
              size="lg"
              className="bg-transparent text-white border border-white hover:bg-white hover:text-blue-900 font-semibold px-8 py-4 text-lg"
            >
              <a href="tel:7819575684">
                <Phone className="h-5 w-5 mr-2" />
                Call Now: (781) 957-5684
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Define a mesma altura mínima para as 2 colunas */}
                <div className="grid grid-cols-1 md:grid-cols-2 md:min-h-[700px]">
                  {service.image && (
                    <div className="relative w-full h-64 md:h-full">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <CardContent className={`p-8 md:h-full flex flex-col ${!service.image ? 'md:col-span-2' : ''}`}>
                    <div className="text-blue-900 mb-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start text-sm text-gray-600"
                        >
                          <CheckCircle className="h-4 w-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto">
                      <Button
                        asChild
                        className="w-full bg-blue-900 hover:bg-blue-800 text-white"
                      >
                        <Link to="/contact">
                          Get Quote
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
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

export default CommercialServices
