import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaGraduationCap, FaRocket } from 'react-icons/fa';

const SectionAbout = () => {
  const skills = [
    { name: 'HTML5', icon: '🌐', level: 95 },
    { name: 'CSS3', icon: '🎨', level: 92 },
    { name: 'JavaScript', icon: '⚡', level: 90 },
    { name: 'React.js', icon: '⚛️', level: 88 },
    { name: 'SQL Server', icon: '🗄️', level: 85 },
    { name: 'MongoDB', icon: '🍃', level: 82 },
    { name: 'Python', icon: '🐍', level: 80 },
    { name: 'Bootstrap', icon: '📱', level: 85 },
  ];

  const experiences = [
    {
      icon: <FaDatabase className="text-2xl text-blue-400" />,
      title: 'Analista de Datos - GCBA',
      description: 'Análisis y visualización de datos para políticas públicas de Cultura Ciudadana y Responsabilidad Social'
    },
    {
      icon: <FaGraduationCap className="text-2xl text-green-400" />,
      title: 'Profesor de Programación - UTN',
      description: 'Diseño de currículas y dictado de clases de programación y desarrollo web'
    },
    {
      icon: <FaCode className="text-2xl text-purple-400" />,
      title: 'Profesor de Informática - Primaria',
      description: 'Enseñanza de fundamentos de programación con Scratch y HTML a alumnos de primaria'
    },
    {
      icon: <FaRocket className="text-2xl text-orange-400" />,
      title: 'Desarrollo Full Stack',
      description: 'Especialización en tecnologías web modernas con enfoque en experiencia de usuario'
    }
  ];

  return (
    <section 
      id="about" 
      className="min-h-screen flex items-center justify-center relative py-20 px-4"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Contenido de texto */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6"
            >
              Sobre <span className="text-gradient">mí</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-lg text-gray-300 leading-relaxed mb-6"
            >
              Soy Ignacio Ravettini Novellino, Analista de Datos y Desarrollador Web con formación en el Centro de e-Learning UTN FRBA.
              Me apasiona convertir datos en información estratégica y también tengo experiencia como profesor de informática y programación.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-lg text-gray-300 leading-relaxed"
            >
              Combino una mirada analítica (SQL, estadística, ETL con Python) con un perfil creativo y pedagógico, 
              lo que me permite comunicar soluciones técnicas de manera clara y accesible.
            </motion.p>
          </div>

          {/* Experiencias */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass rounded-lg p-4 hover-lift"
              >
                <div className="flex items-start space-x-3">
                  {exp.icon}
                  <div>
                    <h3 className="font-semibold text-white mb-1">{exp.title}</h3>
                    <p className="text-sm text-gray-400">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Skills en órbita */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Planeta central (Tierra) */}
          <div className="relative w-80 h-80 mx-auto">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-green-500 to-blue-700 shadow-2xl"
            >
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-green-400 to-blue-600 opacity-80"></div>
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-blue-300 to-green-500 opacity-60"></div>
            </motion.div>

            {/* Skills orbitando */}
            {skills.map((skill, index) => {
              const angle = (index * 360) / skills.length;
              const radius = 140;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  animate={{
                    x: [x, x * 1.1, x],
                    y: [y, y * 1.1, y],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: 0.1 * index + index * 0.2,
                  }}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 hover:border-blue-400 cursor-pointer group"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform">
                      {skill.icon}
                    </span>
                  </motion.div>
                  
                  {/* Tooltip */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-3 py-1 rounded text-sm whitespace-nowrap"
                  >
                    {skill.name}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Texto descriptivo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-400 mt-8 text-lg"
          >
            Front-end, Back-end, Datos y Educación - Mi universo tecnológico
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionAbout;
