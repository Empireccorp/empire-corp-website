// src/pages/Testimonials.jsx
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { 
  Star, 
  Quote, 
  Phone, 
  CheckCircle,
  Building,
  Users
} from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Property Manager",
      company: "Boston Commons Condominiums",
      rating: 5,
      text: "Empire Corporation has been our maintenance partner for over three years. Professional, fast to schedule, and excellent workmanship. They truly understand condo management needs.",
      service: "Building Maintenance (handyperson, painting, cleaning)",
      location: "Boston, MA"
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "Property Manager",
      company: "Harbor View Condominiums",
      rating: 5,
      text: "The quality and organization of the Empire team are impressive. Our building maintenance improved and they exceeded expectations. Highly recommended.",
      service: "Handyperson & Painting",
      location: "Cambridge, MA"
    },
    {
      id: 3,
      name: "Jennifer Martinez",
      title: "Building Owner",
      company: "Allston Commercial Plaza",
      rating: 5,
      text: "Empire’s preventive maintenance program saved us headaches and cost. Reliable, detail-oriented, and always professional.",
      service: "Preventive Maintenance Program",
      location: "Allston, MA"
    },
    {
      id: 4,
      name: "David Thompson",
      title: "Facilities Manager",
      company: "Brookline Office Complex",
      rating: 5,
      text: "We needed an urgent repair and they scheduled us quickly. On-time service, clear communication, and fair pricing.",
      service: "Handyperson — urgent repair (same-day/next-day)",
      location: "Brookline, MA"
    },
    {
      id: 5,
      name: "Lisa Rodriguez",
      title: "Condo Board President",
      company: "Riverside Towers",
      rating: 5,
      text: "Working with Empire has been a game-changer for our building. Transparent communication and great finishes made residents very happy.",
      service: "Interior & Exterior Painting",
      location: "Somerville, MA"
    },
    {
      id: 6,
      name: "Robert Kim",
      title: "Property Owner",
      company: "Newton Square Apartments",
      rating: 5,
      text: "Their attention to detail is remarkable. They don’t just fix issues — they prevent them. Helped us maintain property value and tenant satisfaction.",
      service: "Handyperson & Common Area Cleaning",
      location: "Newton, MA"
    }
  ]

  const stats = [
    { number: "100%", label: "Client Satisfaction", icon: <Star className="h-8 w-8" /> },
    { number: "120+", label: "Projects Completed", icon: <CheckCircle className="h-8 w-8" /> },
    { number: "50+",  label: "Happy Clients",      icon: <Users className="h-8 w-8" /> },
    { number: "12+",  label: "Years Experience",   icon: <Building className="h-8 w-8" /> }
  ]

  const benefits = [
    {
      title: "Proven Track Record",
      description: "Over 12 years delivering quality service across Greater Boston."
    },
    {
      title: "Client-Focused Approach",
      description: "Clear communication and aligned expectations on every project."
    },
    {
      title: "Fast Response",
      description: "Quick scheduling — same-day / next-day whenever possible."
    },
    {
      title: "Quality Guarantee",
      description: "Satisfaction guarantee and workmanship warranty on all jobs."
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Client <span className="text-orange-500">Testimonials</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
              See what our clients say about handyperson, painting, cleaning, and carpentry services delivered to a professional standard.
            </p>
            <div className="flex justify-center mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-8 w-8 text-yellow-400 fill-current mx-1" />
              ))}
            </div>
            <Button 
              asChild
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 text-lg"
            >
              <Link to="/contact">Join Our Happy Clients</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Numbers Speak for Themselves
            </h2>
            <p className="text-xl text-gray-600">
              Results that show our commitment to excellence
            </p>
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

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Real feedback from clients across the Greater Boston Area
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <Card key={t.id} className="hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <Quote className="h-8 w-8 text-blue-900 mr-3" />
                    <div className="flex">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>

                  <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
                    "{t.text}"
                  </blockquote>

                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900">{t.name}</div>
                    <div className="text-sm text-gray-600">{t.title}</div>
                    <div className="text-sm text-blue-600 font-medium">{t.company}</div>
                    <div className="text-xs text-gray-500 mt-2">{t.location}</div>
                    <div className="text-xs text-orange-600 font-medium mt-1">
                      Service: {t.service}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Clients Choose Empire Corporation
            </h2>
            <p className="text-xl text-gray-600">
              The reasons we’re the preferred choice for building maintenance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start">
                    <CheckCircle className="h-8 w-8 mr-4 text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Quote className="h-16 w-16 text-orange-500 mx-auto mb-8" />
            <blockquote className="text-2xl md:text-3xl font-medium mb-8 leading-relaxed">
              "Empire Corporation has been our trusted maintenance partner. Professional, reliable, and high quality on every service."
            </blockquote>
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current mx-1" />
              ))}
            </div>
            <div className="text-lg">
              <div className="font-semibold">Patricia Williams</div>
              <div className="text-blue-300">Senior Property Manager, Boston Property Group</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Join Our Satisfied Clients?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Experience the Empire Corporation difference. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-white text-orange-500 hover:bg-gray-100 font-semibold px-8 py-4 text-lg"
            >
              <Link to="/contact">Get Free Estimate</Link>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-orange-500 font-semibold px-8 py-4 text-lg"
            >
              <a href="tel:7819575684">
                <Phone className="h-5 w-5 mr-2" />
                Call Now: (781) 957-5684
              </a>
            </Button>
          </div>
          <div className="mt-6 text-sm opacity-75">
            Fast Response (same-day / next-day) • Licensed & Insured • 100% Satisfaction Guarantee
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonials
