// src/pages/About.jsx
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import {
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  Star
} from 'lucide-react'

const About = () => {
  const stats = [
    { number: '120+', label: 'Services Completed', icon: <CheckCircle className="h-8 w-8" /> },
    { number: '12+',  label: 'Years Experience',   icon: <Clock className="h-8 w-8" /> },
    { number: 'Fast', label: 'Response (Same-day / Next-day)', icon: <Clock className="h-8 w-8" /> },
    { number: '100%', label: 'Satisfaction Rate',  icon: <Star className="h-8 w-8" /> }
  ]

  const values = [
    {
      title: 'Excellence',
      description:
        'We maintain the highest standards in every project, ensuring quality workmanship and attention to detail.'
    },
    {
      title: 'Reliability',
      description:
        'Our clients count on us for consistent, dependable service. We show up when we say we will.'
    },
    {
      title: 'Transparency',
      description:
        'Clear communication and honest pricing. No surprises, just straightforward professional service.'
    },
    {
      title: 'Innovation',
      description:
        'We stay current with the latest techniques and technologies to provide the best solutions.'
    }
  ]

  // >>> Atualizado: substituí HVAC & Plumbing por Cleaning & Handyperson
  const team = [
    {
      name: 'Professional Team',
      description: 'Our certified professionals bring years of experience to every project.',
      image: '/src/assets/empire_professional_team_square.png'
    },
    {
      name: 'Cleaning Team',
      description:
        'Dedicated crew for condominium common areas and facilities — recurring schedules, deep cleaning, and eco-friendly products.',
      image: '/src/assets/empire_cleaning_team_landscape.png'
    },
    {
      name: 'Handyperson Team',
      description:
        'Multi-trade specialists handling punch lists, light carpentry & drywall, caulking/sealing, hardware adjustments, and small fixes.',
      image: '/src/assets/empire_carpentry_team_corrected_landscape.png'
    },
    {
      name: 'Painting Professionals',
      description:
        'Skilled painters delivering beautiful, long-lasting finishes for interiors, exteriors and common areas.',
      image: '/src/assets/empire_painting_professionals_square.png'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About <span className="text-orange-500">Empire Corporation</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Your trusted partner for comprehensive building maintenance services in the Greater Boston Area for over 12 years.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Located at 74 Franklin St in Allston, Empire Corporation has been providing comprehensive
                building maintenance services to the Greater Boston Area for over 12 years. What started
                as a small local business has grown into a trusted partner for property managers and
                building owners throughout the region.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our commitment to excellence, fast response times, and transparent communication has
                made us the go-to choice for both residential and commercial properties. We understand
                that every building is unique, and we tailor our services to meet the specific needs
                of each client.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We specialize in serving condominiums and commercial buildings, understanding the unique
                challenges that come with maintaining multi-unit properties. Our team of certified
                professionals is equipped to handle everything from routine maintenance to urgent repairs,
                ensuring your property remains safe, functional, and valuable.
              </p>
              <div className="flex items-center space-x-4">
                <MapPin className="h-6 w-6 text-orange-500" />
                <div>
                  <div className="font-semibold text-gray-900">74 Franklin St, Allston, MA</div>
                  <div className="text-gray-600">Serving Greater Boston Area</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Us?</h3>
              <div className="space-y-4">
                {[
                  ['Licensed & Insured', 'Fully licensed and insured for your peace of mind'],
                  ['Fast Response', 'Same-day / next-day scheduling available'],
                  ['Certified Professionals', 'Experienced and certified technicians'],
                  ['Transparent Pricing', 'Clear, upfront pricing with no hidden fees'],
                  ['Quality Guarantee', '100% satisfaction guarantee on all work']
                ].map(([title, desc], idx) => (
                  <div className="flex items-start" key={idx}>
                    <CheckCircle className="h-6 w-6 mr-3 text-green-500 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{title}</h4>
                      <p className="text-gray-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Track Record</h2>
            <p className="text-xl text-gray-600">Numbers that speak to our commitment and expertise</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="text-blue-900 mb-4 flex justify-center">{stat.icon}</div>
                  <div className="text-4xl font-bold text-blue-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Experienced professionals dedicated to excellence</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-w-1 aspect-h-1">
                  <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-gray-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work with Us?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Experience the Empire Corporation difference. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-blue-900 hover:bg-orange-500 hover:text-white font-semibold px-8 py-4 text-lg"
            >
              <Link to="/contact">Get Free Estimate</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-white text-blue-900 hover:bg-orange-500 hover:text-white font-semibold px-8 py-4 text-lg"
            >
              <a href="tel:7819575684">
                <Phone className="h-5 w-5 mr-2" />
                Call Now: (781) 957-5684
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
