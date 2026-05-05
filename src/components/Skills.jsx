const skillsData = [
  { name: 'React.js', level: 90, color: 'from-pink-500 to-rose-500' },
  { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-amber-500' },
  { name: 'Tailwind CSS', level: 95, color: 'from-cyan-400 to-teal-500' },
  { name: 'Node.js', level: 75, color: 'from-green-400 to-emerald-500' },
  { name: 'MongoDB', level: 80, color: 'from-emerald-500 to-green-600' },
  { name: 'Git & GitHub', level: 90, color: 'from-gray-500 to-gray-700' },
]

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6 bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 to-gray-700 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">
            Skills &amp; Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {skillsData.map((skill, index) => (
            <div key={index} className="group relative">
              <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/30 dark:border-slate-700/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 hover:border-blue-200 dark:hover:border-blue-800">
                <h3 className="text-2xl font-black mb-6 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{skill.name}</h3>
                <div className="relative">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-2xl h-4 overflow-hidden">
                    <div 
                      className={`h-4 bg-gradient-to-r ${skill.color} rounded-2xl transition-all duration-1000`}
                      style={{width: `${skill.level}%`}}
                    ></div>
                  </div>
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-600 dark:text-gray-400">
                    {skill.level}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

