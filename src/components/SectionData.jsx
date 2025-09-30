import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const SectionData = () => {
  // Datos para el gráfico de habilidades
  const skillsData = {
    labels: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'SQL Server', 'MongoDB', 'Python', 'Bootstrap'],
    datasets: [
      {
        label: 'Nivel de competencia (%)',
        data: [95, 92, 90, 88, 85, 82, 80, 85],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)',
          'rgba(199, 199, 199, 0.8)',
          'rgba(83, 102, 255, 0.8)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
          'rgba(199, 199, 199, 1)',
          'rgba(83, 102, 255, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Datos para el gráfico de distribución de tiempo
  const timeDistributionData = {
    labels: ['Front-end', 'Back-end/BBDD', 'Datos y Analítica', 'Educación'],
    datasets: [
      {
        data: [35, 30, 25, 10],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#ffffff',
        },
      },
      title: {
        display: true,
        color: '#ffffff',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: '#ffffff',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      x: {
        ticks: {
          color: '#ffffff',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#ffffff',
          padding: 20,
        },
      },
    },
  };

  const timelineData = [
    {
      year: '2023',
      title: 'Diplomatura en Desarrollo Web Full Stack',
      description: 'Formación completa en UTN FRBA: HTML, CSS, Bootstrap, JavaScript, TypeScript, React, SQL Server, MongoDB, jQuery',
      color: 'bg-blue-500'
    },
    {
      year: '2024',
      title: 'Profesor de Programación - UTN',
      description: 'Diseño de currículas y dictado de clases de programación y desarrollo web (may 2024 - feb 2025)',
      color: 'bg-green-500'
    },
    {
      year: '2024-2025',
      title: 'Profesor de Informática - Primaria',
      description: 'Enseñanza de fundamentos de programación con Scratch y HTML en colegios primarios',
      color: 'bg-purple-500'
    },
    {
      year: '2024 (Mar)',
      title: 'Pasante - Grupo MSA',
      description: 'Experiencia de prácticas profesionales en el sector privado (mar 2024)',
      color: 'bg-orange-500'
    },
    {
      year: '2025',
      title: 'Analista de Datos - GCBA',
      description: 'Análisis y visualización de datos para políticas públicas de Cultura Ciudadana y Responsabilidad Social (abr 2025 - actual)',
      color: 'bg-red-500'
    }
  ];

  return (
    <section 
      id="data" 
      className="min-h-screen flex items-center justify-center relative py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Título de la sección */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6">
            Mis <span className="text-gradient">Datos</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Visualización de habilidades, experiencia y evolución profesional
          </p>
        </motion.div>

        {/* Grid de visualizaciones */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Gráfico de habilidades */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-6 text-center">
              Habilidades Técnicas
            </h3>
            <div className="h-80">
              <Bar data={skillsData} options={chartOptions} />
            </div>
          </motion.div>

          {/* Gráfico de distribución de tiempo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-6 text-center">
              Distribución de Tiempo
            </h3>
            <div className="h-80 flex items-center justify-center">
              <div className="w-64 h-64">
                <Doughnut data={timeDistributionData} options={doughnutOptions} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Línea de tiempo */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass rounded-xl p-8"
        >
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">
            Línea de Tiempo Profesional
          </h3>
          
          <div className="relative">
            {/* Línea central */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500"></div>
            
            {/* Eventos de la línea de tiempo */}
            <div className="space-y-8">
              {timelineData.map((event, index) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Contenido del evento */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="glass rounded-lg p-4 hover-lift">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`w-3 h-3 rounded-full ${event.color}`}></span>
                        <span className="text-blue-400 font-semibold">{event.year}</span>
                      </div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {event.title}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Punto en la línea */}
                  <div className="relative z-10">
                    <div className={`w-4 h-4 rounded-full ${event.color} border-4 border-gray-900`}></div>
                  </div>

                  {/* Espacio vacío */}
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Estadísticas adicionales */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { label: 'Proyectos Completados', value: '8+', icon: '🚀' },
            { label: 'Tecnologías Dominadas', value: '8+', icon: '⚡' },
            { label: 'Años de Experiencia', value: '2+', icon: '📈' },
            { label: 'Estudiantes Enseñados', value: '100+', icon: '👨‍🏫' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="glass rounded-lg p-6 text-center hover-lift"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SectionData;

