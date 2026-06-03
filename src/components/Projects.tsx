import { motion } from 'framer-motion';
import { ExternalLink, Clock, FolderOpen } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  // Decorative mock app gradients based on project
  const projectGradients: Record<string, string> = {
    'news-study': 'from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-800',
    'habit-tracker': 'from-purple-600 to-pink-600 dark:from-purple-750 dark:to-pink-750',
    'semiconductor-helper': 'from-cyan-500 to-teal-500 dark:from-cyan-600 dark:to-teal-600'
  };

  return (
    <section id="projects" className="py-20 md:py-28 bg-white dark:bg-neutral-950 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[35vw] h-[35vw] rounded-full bg-brand-lightBlue/3 dark:bg-brand-lightBlue/1 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-center"
        >
          {/* Section Indicator */}
          <motion.p
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-widest text-brand-blue dark:text-brand-lightBlue mb-3"
          >
            04. 실제 사례
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-neutral-900 dark:text-white text-center mb-5"
          >
            바이브코딩으로 완성된 결과물
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400 text-center max-w-2xl mb-12 leading-relaxed"
          >
            실제 초보 개발자나 비개발자가 AI와 대화하며 단기간에 빌드한 <br />
            실제 서비스들을 직접 확인해 보세요.
          </motion.p>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
                className="bg-neutral-50 dark:bg-neutral-900 rounded-3xl border border-neutral-200/60 dark:border-neutral-800/80 shadow-lg shadow-neutral-100/50 dark:shadow-none overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Decorative App Frame Mockup */}
                  <div className={`h-36 bg-gradient-to-tr ${projectGradients[project.id] || 'from-neutral-700 to-neutral-900'} relative p-4 flex flex-col justify-between overflow-hidden`}>
                    
                    {/* Top Bar Circles */}
                    <div className="flex gap-1 z-10">
                      <span className="w-2 h-2 rounded-full bg-white/20"></span>
                      <span className="w-2 h-2 rounded-full bg-white/20"></span>
                      <span className="w-2 h-2 rounded-full bg-white/20"></span>
                    </div>

                    {/* Central Folder Icon representation */}
                    <div className="absolute right-[-10px] bottom-[-20px] opacity-10 text-white pointer-events-none">
                      <FolderOpen size={150} />
                    </div>

                    {/* Project Header Tag inside Mockup */}
                    <div className="z-10 bg-white/10 backdrop-blur-md border border-white/15 rounded-lg p-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Clock size={12} className="text-white/80" />
                        <span className="text-[10px] font-semibold text-white/90">제작 시간</span>
                      </div>
                      <span className="text-[11px] font-black text-white">{project.duration}</span>
                    </div>

                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-neutral-200/50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white mb-2.5">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[14px] font-medium text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer Link button */}
                <div className="p-6 pt-0">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 dark:bg-neutral-850 hover:bg-brand-blue dark:hover:bg-brand-blue text-white font-bold text-[14px] transition-colors duration-250 shadow-sm"
                  >
                    프로젝트 보기
                    <ExternalLink size={14} />
                  </a>
                </div>

              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
