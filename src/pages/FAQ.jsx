// src/pages/FAQ.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  Clock,
  Shield,
  CheckCircle,
  HelpCircle,
  MessageSquare
} from 'lucide-react'

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set([0])) // First item open by default

  const toggleItem = (index) => {
    const next = new Set(openItems)
    next.has(index) ? next.delete(index) : next.add(index)
    setOpenItems(next)
  }

  // ✅ Apenas serviços que você oferece
  const faqCategories = [
    {
      title: "General Services",
      faqs: [
        {
          question: "What types of building maintenance services do you provide?",
          answer:
            "We focus on handyperson services, interior & exterior painting, professional common-area cleaning, and residential/commercial carpentry. We specialize in condominiums and commercial buildings across Greater Boston."
        },
        {
          question: "How quickly can you schedule service?",
          answer:
            "We prioritize fast response. Same-day or next-day scheduling is often available depending on scope and calendar."
        },
        {
          question: "What areas do you serve?",
          answer:
            "Boston and the Greater Boston Area, including Cambridge, Somerville, Allston, Brighton, Brookline, Newton, Watertown, Medford, Malden, Quincy, and nearby communities."
        },
        {
          question: "Are you licensed and insured?",
          answer:
            "Yes. We are fully insured and operate with the appropriate registrations for the services we provide."
        }
      ]
    },
    {
      title: "Pricing & Estimates",
      faqs: [
        {
          question: "Do you provide free estimates?",
          answer:
            "Yes. We offer free, no-obligation estimates. You’ll receive transparent, upfront pricing with no hidden fees."
        },
        {
          question: "How is pricing determined?",
          answer:
            "Pricing is based on scope, materials, labor, and project complexity. You’ll get a detailed estimate so you know exactly what’s included."
        },
        {
          question: "Do you offer maintenance plans?",
          answer:
            "Yes. We can tailor recurring maintenance for common areas and routine tasks to keep your property in top condition."
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept cash, check, and major credit cards. For larger projects, we can discuss staged payments."
        }
      ]
    },
    {
      title: "Service Process",
      faqs: [
        {
          question: "What are your business hours?",
          answer:
            "Monday–Friday 7:00 AM – 6:00 PM and Saturday 8:00 AM – 4:00 PM. For urgent needs, we’ll do our best to fit you in quickly."
        },
        {
          question: "Do you guarantee your work?",
          answer:
            "Yes. We stand behind our work with a 100% satisfaction guarantee and workmanship warranty."
        },
        {
          question: "Do you clean up after completing the work?",
          answer:
            "Absolutely. We leave work areas tidy and ready for use."
        }
      ]
    },
    {
      title: "Specialized Services",
      faqs: [
        {
          question: "Do you handle both residential and commercial properties?",
          answer:
            "Yes. Most of our work is for condominiums (common areas and units) and commercial buildings."
        },
        {
          question: "Can you help with preventive maintenance?",
          answer:
            "Yes. We can create a custom punch-list and recurring schedule for common areas and small repairs."
        },
        {
          question: "Do you work with property managers and condo boards?",
          answer:
            "Every day. We keep communication clear and scheduling predictable, with minimal disruption to residents."
        }
      ]
    }
  ]

  // ✅ Quick Facts sem “24/7”
  const quickFacts = [
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Fast Response",
      description: "Same-day / next-day when possible"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Licensed & Insured",
      description: "Protected and professional"
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Satisfaction Guaranteed",
      description: "Workmanship warranty included"
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: "Free Estimates",
      description: "No-obligation consultations"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <HelpCircle className="h-16 w-16 text-orange-500 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Frequently Asked <span className="text-orange-500">Questions</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Find answers about our handyperson, painting, cleaning, and carpentry services. Can’t find what you need? Contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 text-lg"
              >
                <Link to="/contact">Get Free Estimate</Link>
              </Button>
              {/* ✅ Botão branco com texto azul (alto contraste) */}
              <Button
                asChild
                size="lg"
                className="bg-white text-blue-900 hover:bg-blue-100 font-semibold px-8 py-4 text-lg"
              >
                <a href="tel:7819575684">
                  <Phone className="h-5 w-5 mr-2" />
                  Call: (781) 957-5684
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quick Facts About Our Services
            </h2>
            <p className="text-xl text-gray-600">Key information about working with Empire Corporation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickFacts.map((fact, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="text-blue-900 mb-4 flex justify-center">{fact.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{fact.title}</h3>
                  <p className="text-gray-600">{fact.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                {category.title}
              </h2>
              <div className="space-y-4">
                {category.faqs.map((faq, faqIndex) => {
                  const globalIndex = categoryIndex * 10 + faqIndex
                  const isOpen = openItems.has(globalIndex)
                  return (
                    <Card key={faqIndex} className="overflow-hidden">
                      <button
                        onClick={() => toggleItem(globalIndex)}
                        className="w-full text-left p-6 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <h3 className="text-lg font-semibold text-gray-900 pr-4">
                            {faq.question}
                          </h3>
                          {isOpen ? (
                            <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                          )}
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6">
                          <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageSquare className="h-16 w-16 text-orange-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Our team is happy to help. Reach out for answers tailored to your property.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <Phone className="h-8 w-8 text-orange-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-blue-100">(781) 957-5684</p>
              <p className="text-sm text-blue-300">Fast response during business hours</p>
            </div>
            <div>
              <MessageSquare className="h-8 w-8 text-orange-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Email Us</h3>
              <p className="text-blue-100">contact@empireccorp.com</p>
              <p className="text-sm text-blue-300">Typically replies same business day</p>
            </div>
            <div>
              <CheckCircle className="h-8 w-8 text-orange-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Get Estimate</h3>
              <p className="text-blue-100">Free, no-obligation consultation</p>
              <p className="text-sm text-blue-300">Simple and transparent</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 text-lg">
              <Link to="/contact">Contact Us Now</Link>
            </Button>
            <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-100 font-semibold px-8 py-4 text-lg">
              <a href="tel:7819575684">
                <Phone className="h-5 w-5 mr-2" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience Professional Service?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join our satisfied clients and see why we’re a trusted choice for building maintenance.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-orange-500 hover:bg-gray-100 font-semibold px-8 py-4 text-lg"
          >
            <Link to="/contact">Get Your Free Estimate Today</Link>
          </Button>
          <div className="mt-6 text-sm opacity-75">
            Fast Response (same-day / next-day) • Licensed & Insured • 100% Satisfaction Guarantee
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
