// src/pages/Contact.jsx
import { useState } from 'react'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle,
  Send,
  MessageSquare,
  Shield
} from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    property: '',
    message: '',
    urgent: false
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thanks! We’ll get back to you shortly (same-day or next-day when possible).')
  }

  // ✅ Somente serviços que você mantém
  const services = [
    'Handyperson / General Maintenance',
    'Painting Services',
    'Professional Cleaning',
    'Carpentry Services',
    'Flooring (install/repair)',
    'Other'
  ]

  // ✅ Métodos de contato sem “24/7”
  const contactMethods = [
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Call Us",
      primary: "(781) 957-5684",
      secondary: "Fast response during business hours",
      action: "tel:7819575684",
      urgent: true
    },
    {
      icon: <Mail className="h-8 w-8" />,
      title: "Email Us",
      primary: "contact@empireccorp.com",
      secondary: "Typical reply same business day",
      action: "mailto:contact@empireccorp.com",
      urgent: false
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Visit Us",
      primary: "74 Franklin St",
      secondary: "Allston, MA",
      action: "https://maps.google.com/?q=74+Franklin+St+Allston+MA",
      urgent: false
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: "Get Quote",
      primary: "Free Estimate",
      secondary: "No-obligation consultation",
      action: "#quote-form",
      urgent: false
    }
  ]

  // ✅ Benefícios sem “24/7 Emergency”
  const benefits = [
    "Free, no-obligation estimates",
    "Licensed & insured professionals",
    "Fast response (same-day / next-day when possible)",
    "Transparent, upfront pricing",
    "100% satisfaction guarantee"
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Contact <span className="text-orange-500">Empire Corporation</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Ready to experience professional building maintenance? Reach out for a free consultation and estimate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 text-lg"
              >
                <a href="tel:7819575684">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now: (781) 957-5684
                </a>
              </Button>
              {/* ✅ Mesmo estilo do FAQ: fundo branco + texto azul */}
              <Button 
                asChild
                size="lg"
                className="bg-white text-blue-900 hover:bg-blue-100 font-semibold px-8 py-4 text-lg"
              >
                <a href="#quote-form">
                  <Send className="h-5 w-5 mr-2" />
                  Get Free Estimate
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">Choose what works best for you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <Card key={index} className={`text-center hover:shadow-lg transition-shadow ${method.urgent ? 'ring-2 ring-orange-500' : ''}`}>
                <CardContent className="p-8">
                  <div className={`mb-4 flex justify-center ${method.urgent ? 'text-orange-500' : 'text-blue-900'}`}>
                    {method.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{method.title}</h3>
                  <div className="text-lg font-medium text-gray-900 mb-1">{method.primary}</div>
                  <div className="text-sm text-gray-600 mb-4">{method.secondary}</div>
                  <Button 
                    asChild
                    className={`w-full ${method.urgent ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-900 hover:bg-blue-800'} text-white`}
                  >
                    <a href={method.action} target={method.action.startsWith('http') ? '_blank' : '_self'}>
                      {method.urgent ? 'Call Now' : 'Contact'}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="quote-form" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get Your Free Estimate</h2>
            <p className="text-xl text-gray-600">Fill out the form and we’ll reply quickly</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                        <Input id="name" name="name" type="text" required value={formData.name} onChange={handleInputChange} placeholder="Your full name" className="w-full" />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                        <Input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} placeholder="your@email.com" className="w-full" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                        <Input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleInputChange} placeholder="(781) 555-0123" className="w-full" />
                      </div>
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Service Needed *</label>
                        <select id="service" name="service" required value={formData.service} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="property" className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                      <select id="property" name="property" value={formData.property} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="">Select property type</option>
                        <option value="residential">Residential/Condominium</option>
                        <option value="commercial">Commercial Building</option>
                        <option value="mixed">Mixed Use</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Project Details</label>
                      <Textarea id="message" name="message" rows={4} value={formData.message} onChange={handleInputChange} placeholder="Please describe your project or maintenance needs..." className="w-full" />
                    </div>

                    <div className="flex items-center">
                      <input id="urgent" name="urgent" type="checkbox" checked={formData.urgent} onChange={handleInputChange} className="h-4 w-4 text-orange-500 focus:ring-orange-500 border-gray-300 rounded" />
                      <label htmlFor="urgent" className="ml-2 block text-sm text-gray-700">This is time-sensitive (please prioritize if possible)</label>
                    </div>

                    <Button type="submit" size="lg" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 text-lg">
                      <Send className="h-5 w-5 mr-2" />
                      Send My Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Benefits Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* ✅ Trocado de “Emergency Service” para “Fast Response” */}
              <Card className="bg-blue-900 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Clock className="h-6 w-6 mr-2" />
                    <h3 className="text-xl font-semibold">Fast Response</h3>
                  </div>
                  <p className="mb-4">Same-day or next-day scheduling when possible. Call and we’ll do our best to fit you in.</p>
                  <Button 
                    asChild
                    className="w-full bg-white text-blue-900 hover:bg-blue-100"
                  >
                    <a href="tel:7819575684">
                      <Phone className="h-4 w-4 mr-2" />
                      (781) 957-5684
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Shield className="h-6 w-6 mr-2 text-blue-900" />
                    <h3 className="text-xl font-semibold text-gray-900">Licensed & Insured</h3>
                  </div>
                  <p className="text-gray-600">Work with peace of mind—fully insured and professional.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Hours */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Visit Our Office</h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 mr-3 text-orange-500 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Empire Corporation</div>
                    <div className="text-gray-600">74 Franklin St</div>
                    <div className="text-gray-600">Allston, MA 02134</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-6 w-6 mr-3 text-orange-500 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Business Hours</div>
                    <div className="text-gray-600">Monday – Friday: 7:00 AM – 6:00 PM</div>
                    <div className="text-gray-600">Saturday: 8:00 AM – 4:00 PM</div>
                    <div className="text-gray-600">Sunday: Closed</div>
                  </div>
                </div>
              </div>
              <Button 
                asChild
                className="bg-blue-900 hover:bg-blue-800 text-white"
              >
                <a href="https://maps.google.com/?q=74+Franklin+St+Allston+MA" target="_blank" rel="noopener noreferrer">
                  <MapPin className="h-4 w-4 mr-2" />
                  Get Directions
                </a>
              </Button>
            </div>

            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="h-12 w-12 mx-auto mb-4" />
                <p>Interactive map would be embedded here</p>
                <p className="text-sm">74 Franklin St, Allston, MA</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
