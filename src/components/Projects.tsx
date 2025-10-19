import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Projects: React.FC = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const projects = t("projects.items", { returnObjects: true }) as Array<{
    title: string;
    description: string;
    tech: string[];
    image: string;
  }>;

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-40 h-40 bg-egyptian-100 dark:bg-egyptian-900/20 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-egyptian-200 dark:bg-egyptian-800/20 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-egyptian-300 dark:bg-egyptian-700/10 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          {/* Enhanced Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <motion.div
              className="inline-flex items-center space-x-3 rtl:space-x-reverse mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-egyptian-600 to-egyptian-800 rounded-xl flex items-center justify-center shadow-lg">
                <i className="fas fa-code text-white text-lg"></i>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 via-egyptian-600 to-gray-900 dark:from-white dark:via-egyptian-400 dark:to-white bg-clip-text text-transparent">
                {t("projects.title")}
              </h2>
            </motion.div>
            <motion.div
              className="w-32 h-1 bg-gradient-to-r from-egyptian-500 via-egyptian-600 to-egyptian-700 mx-auto rounded-full shadow-lg"
              whileHover={{ scaleX: 1.2 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Enhanced Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(16, 52, 166, 0.15)",
                }}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group relative"
              >
                {/* Enhanced Project Image */}
                <div className="relative overflow-hidden">
                  <div className="w-full h-52 bg-gradient-to-br from-egyptian-100 via-egyptian-200 to-egyptian-300 dark:from-egyptian-900 dark:via-egyptian-800 dark:to-egyptian-700 flex items-center justify-center relative">
                    {/* Animated background pattern */}
                    <motion.div
                      className="absolute inset-0 opacity-20"
                      animate={{
                        backgroundPosition: ["0% 0%", "100% 100%"],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{
                        background:
                          "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)",
                        backgroundSize: "200% 200%",
                      }}
                    />

                    <motion.i
                      className="fas fa-code text-6xl text-egyptian-600 dark:text-egyptian-400 relative z-10"
                      whileHover={{
                        scale: 1.2,
                        rotate: 10,
                        filter: "drop-shadow(0 0 20px rgba(16, 52, 166, 0.5))",
                      }}
                      transition={{ duration: 0.3 }}
                    ></motion.i>

                    {/* Enhanced decorative elements */}
                    <motion.div
                      className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-br from-egyptian-200 to-egyptian-300 dark:from-egyptian-800 dark:to-egyptian-700 rounded-full opacity-70 shadow-lg"
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.div
                      className="absolute bottom-4 left-4 w-8 h-8 bg-gradient-to-br from-egyptian-300 to-egyptian-400 dark:from-egyptian-700 dark:to-egyptian-600 rounded-full opacity-60 shadow-lg"
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [360, 180, 0],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                      }}
                    />

                    {/* Corner accent */}
                    <motion.div
                      className="absolute top-2 left-2 w-4 h-4 bg-egyptian-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      animate={{
                        scale: [1, 1.5, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>

                  {/* Enhanced overlay with better animations */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-8"
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                  >
                    <div className="flex space-x-4 rtl:space-x-reverse">
                      <motion.a
                        whileHover={{
                          scale: 1.15,
                          y: -5,
                          boxShadow: "0 10px 25px rgba(16, 52, 166, 0.3)",
                        }}
                        whileTap={{ scale: 0.9 }}
                        href="#"
                        className="w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center text-egyptian-600 hover:bg-egyptian-600 hover:text-white transition-all duration-300 shadow-xl"
                      >
                        <i className="fab fa-github text-xl"></i>
                      </motion.a>
                      <motion.a
                        whileHover={{
                          scale: 1.15,
                          y: -5,
                          boxShadow: "0 10px 25px rgba(16, 52, 166, 0.3)",
                        }}
                        whileTap={{ scale: 0.9 }}
                        href="#"
                        className="w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center text-egyptian-600 hover:bg-egyptian-600 hover:text-white transition-all duration-300 shadow-xl"
                      >
                        <i className="fas fa-external-link-alt text-xl"></i>
                      </motion.a>
                    </div>
                  </motion.div>
                </div>

                {/* Enhanced Project Content */}
                <div className="p-8">
                  <motion.h3
                    className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-egyptian-600 dark:group-hover:text-egyptian-400 transition-colors duration-300"
                    whileHover={{ scale: 1.02 }}
                  >
                    {project.title}
                  </motion.h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Enhanced Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        whileHover={{
                          scale: 1.05,
                          y: -2,
                          boxShadow: "0 5px 15px rgba(16, 52, 166, 0.2)",
                        }}
                        className="px-4 py-2 bg-gradient-to-r from-egyptian-100 to-egyptian-200 dark:from-egyptian-900 dark:to-egyptian-800 text-egyptian-800 dark:text-egyptian-200 text-xs font-semibold rounded-full border border-egyptian-200 dark:border-egyptian-700 transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Enhanced Action Buttons */}
                  <div className="flex space-x-3 rtl:space-x-reverse">
                    <motion.a
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                        boxShadow: "0 10px 25px rgba(16, 52, 166, 0.3)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      href="#"
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-egyptian-600 to-egyptian-700 hover:from-egyptian-700 hover:to-egyptian-800 text-white text-sm font-semibold rounded-xl transition-all duration-300 text-center relative overflow-hidden group"
                    >
                      <motion.div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                      <span className="relative z-10">
                        {t("projects.viewCode")}
                      </span>
                    </motion.a>
                    <motion.a
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                        boxShadow: "0 10px 25px rgba(16, 52, 166, 0.3)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      href="#"
                      className="flex-1 px-6 py-3 border-2 border-egyptian-600 text-egyptian-600 dark:text-egyptian-400 hover:bg-egyptian-600 hover:text-white dark:hover:text-white text-sm font-semibold rounded-xl transition-all duration-300 text-center relative overflow-hidden group"
                    >
                      <motion.div className="absolute inset-0 bg-egyptian-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      <span className="relative z-10">
                        {t("projects.liveDemo")}
                      </span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Enhanced View More Projects */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <motion.a
              whileHover={{
                scale: 1.05,
                y: -3,
                boxShadow: "0 15px 35px rgba(0, 0, 0, 0.2)",
              }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/mohamedramadan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 rtl:space-x-reverse px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-gray-200 rounded-2xl font-semibold transition-all duration-300 relative overflow-hidden group shadow-xl"
            >
              <motion.div className="absolute inset-0 bg-gradient-to-r from-egyptian-600/20 to-egyptian-700/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <motion.i
                className="fab fa-github text-xl relative z-10"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10">
                {t("projects.viewMoreProjects")}
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
