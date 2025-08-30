// src/pages/ResidentialServices.jsx
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import {
  CheckCircle,
  Paintbrush,
  Hammer,
  Wrench,
  Star,
  ArrowRight
} from 'lucide-react'

// Imagens
import handypersonImg from '../assets/empire_residencial_carpentry.png'
import paintingImg    from '../assets/empire_exterior_painting_corrected_9x16.png'
import cleaningImg    from '../assets/empire_common_area_cleaning_9x16.png'
import carpentryImg   from '../assets/empire_carpentry_team_corrected_landscape.png'

const ResidentialServices = () => {
  const services = [
    {
      icon: <Wrench className="h-12 w-12 text-blue-900" />,
      title: 'Handyperson Services',
      description:
        'General maintenance and small repairs for condos and residential buildings. Ideal for punch lists and quick fixes without the need for multiple vendors.',
      features: [
        'Minor plumbing fixes (leaks, traps, faucets)',
        'Caulking & sealing (kitchen/bath, tubs, showers)',
        'Light carpentry & drywall patch/repair',
        'Door hardware, hinges & locks adjustment',
        'Fixture installs (shelves, blinds, TVs, mirrors)',
        'Appliance hookups (non-gas) & trim adjustments'
      ],
      image: handypersonImg
    },
    {
      icon: <Paintbrush className="h-12 w-12 text-blue-900" />,
      title: 'Interior & Exterior Painting',
      description:
        'Professional painting services for residential properties and common areas, using premium materials and proper surface preparation.',
      features: [
        'Interior painting',
        'Exterior painting & coating',
        'Color consultation',
        'Surface preparation',
        'Pressure washing',
        'Common area painting'
      ],
      image: paintingImg
    },
    {
      icon: <Star className="h-12 w-12 text-blue-900" />,
      title: 'Common Area Cleaning',
      description:
        'Professional and recurring cleaning for condominium common areas and facilities.',
      features: [
        'Lobby & hallway cleaning',
        'Stairwell maintenance',
        'Elevator cleaning',
        'Gym & amenity cleaning',
        'Eco-friendly products',
        'Flexible scheduling'
      ],
      image: cleaningImg
    },
    {
      icon: <Hammer className="h-12 w-12 text-blue-900" />,
      title: 'Residential Carpentry',
      description:
        'Custom carpentry and repairs for residential properties.',
      features: [
        'Cabinet installation & repair',
        'Trim & molding work',
        'Door & window installation',
        'Deck & balcony repair',
        'Custom built-ins',
        'Flooring installation'
      ],
      image: carpentryImg
    }
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Residential Services
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Mesma altura nas duas colunas no desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 md:min-h-[700px]">
                {service.image && (
                  <div className="relative w-full h-64 md:h-full bg-gray-100">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover"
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
                    {(service.features || []).map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Botão grudado no rodapé da coluna */}
                  <div className="mt-auto">
                    <Button asChild className="w-full bg-blue-900 hover:bg-blue-800 text-white">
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
    </div>
  )
}

export default ResidentialServices
