const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-800">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
        <div className="animate-float">
          <h1 className="text-5xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            Ndatimana Yves
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0">
            Aspiring <span className="font-bold text-blue-600 dark:text-blue-400">Software Developer</span> | SOD Student | Building modern web applications with React &amp; Tailwind
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-semibold hover:bg-blue-700 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Explore Projects
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 border-2 border-gray-300 dark:border-gray-600 rounded-2xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" 
            alt="Ndatimana Yves" 
            className="w-96 h-96 lg:w-[500px] lg:h-[500px] object-cover rounded-3xl shadow-2xl mx-auto lg:mx-0 animate-float"
          />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Home

