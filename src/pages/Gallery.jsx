// src/pages/Gallery.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { 
  Phone, 
  ArrowRight,
  Eye
} from 'lucide-react'

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Categorias apenas do que você oferece
  const categories = [
    { id: 'all',          name: 'All Projects' },
    { id: 'handyperson',  name: 'Handyperson' },
    { id: 'painting',     name: 'Painting' },
    { id: 'cleaning',     name: 'Cleaning' },
    { id: 'carpentry',    name: 'Carpentry' },
  ]

  // Projetos — sem roofing/hvac/plumbing
  const projects = [
    {
      id: 1,
      title: "Handyperson – Punch List & Small Repairs",
      category: "handyperson",
      description:
        "Quick fixes for offices and condos: drywall patch, caulking, hardware adjustments, minor plumbing (non-gas), shelving & mounts.",
      image: "/src/assets/empire_residencial_carpentry.png", // troque se preferir
      location: "Boston, MA",
      type: "Condo / Commercial Suite"
    },
    {
      id: 2,
      title: "Interior Painting Project",
      category: "painting",
      description:
        "Professional interior repaint with proper surface prep and low-VOC materials for common areas.",
      image: "/src/assets/empire_interior_painting_project_landscape.png",
      location: "Somerville, MA",
      type: "Condominium Common Area"
    },
    {
      id: 3,
      title: "Common Area Cleaning – Recurring",
      category: "cleaning",
      description:
        "Lobby, corridors, elevators and amenities — recurring schedule with checklists and eco-friendly products.",
      image: "/src/assets/empire_cleaning_team_landscape.png",
      location: "Quincy, MA",
      type: "Condominium Building"
    },
    {
      id: 4,
      title: "Custom Carpentry Renovation",
      category: "carpentry",
      description:
        "Built-ins, trim & molding, cabinet adjustments and finish carpentry for residential units.",
      image: "/src/assets/empire_carpentry_team_corrected_landscape.png",
      location: "Brookline, MA",
      type: "Residential Unit"
    }
  ]

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter(p => p.category === selectedCategory)

  const stats = [
    { number: "120+", label: "Projects Completed" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "12+",  label: "Years Experience" },
    { number: "Fast", label: "Response (Same-day/Next-day)" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="text-orange-500">Work Gallery</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
              See the quality and professionalism we bring to handyperson, painting, cleaning and carpentry projects across Greater Boston.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 text-lg"
            >
              <Link to="/contact">Get Your Free Estimate</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filtro */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                      {categories.find(cat => cat.id === project.category)?.name}
                    </span>
                    <Eye className="h-5 w-5 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="space-y-2 mb-4 text-sm text-gray-500">
                    <div><span className="font-medium">Location:</span> <span className="ml-1">{project.location}</span></div>
                    <div><span className="font-medium">Type:</span> <span className="ml-1">{project.type}</span></div>
                  </div>
                  <Button asChild className="w-full bg-blue-900 hover:bg-blue-800 text-white">
                    <Link to="/contact">
                      Get Similar Service
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">How we deliver exceptional results on every project</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-900 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Assessment</h3>
              <p className="text-gray-600">
                We assess your property and needs, providing clear recommendations and upfront pricing.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-900 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Execution</h3>
              <p className="text-gray-600">
                Certified pros complete the work with quality materials and best practices.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-900 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Follow-up</h3>
              <p className="text-gray-600">
                Final quality checks and support with warranty coverage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join our satisfied clients and experience the Empire Corporation difference.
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
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Gallery
