const projects = [
  {
    title: 'SDMS - School Data Management System',
    description: 'Comprehensive school management platform for handling student records, teacher management, attendance tracking, grade management, and administrative dashboards.',
    technologies: 'React • Node.js • MongoDB • Tailwind CSS • Chart.js',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80',
    live: 'https://sdms.yvesndatimana.netlify.app',
    github: 'https://github.com/yvesndatimana/sdms'
  },
  {
    title: 'Bank Integration System',
    description: 'Secure payment gateway integration platform connecting multiple banking APIs with real-time transaction processing and fraud detection.',
    technologies: 'React • Express.js • Stripe API • Socket.io • PostgreSQL',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    live: 'https://bank.yvesndatimana.netlify.app',
    github: 'https://github.com/yvesndatimana/bank-integration'
  },
  {
    title: 'E-commerce Platform',
    description: 'Full-stack e-commerce solution with product catalog, shopping cart, payment processing, order management, and admin dashboard.',
    technologies: 'React • Firebase • Stripe • Tailwind CSS • Framer Motion',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    live: 'https://shop.yvesndatimana.netlify.app',
    github: 'https://github.com/yvesndatimana/ecommerce'
  }
]

const ProjectCard = ({ project }) => (
  <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-800 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-4">
    <div className="relative overflow-hidden rounded-t-3xl h-64">
      <img 
        src={project.image} 
        alt={project.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    <div className="p-8">
      <h3 className="text-2xl font-black mb-4 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
        {project.description}
      </p>
      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-8 uppercase tracking-wide">
        {project.technologies}
      </p>
      <div className="flex space-x-4">
        <a 
          href={project.live} 
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Live Demo
        </a>
        <a 
          href={project.github} 
          className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
        >
          View Code
        </a>
      </div>
    </div>
  </div>
)

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 bg-gradient-to-b from-gray-50 to-slate-100 dark:from-slate-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 to-gray-700 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

