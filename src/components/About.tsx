import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const About: React.FC = () => {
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

  const skillVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-32 h-32 bg-egyptian-100 dark:bg-egyptian-900/20 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-egyptian-200 dark:bg-egyptian-800/20 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-egyptian-300 dark:bg-egyptian-700/10 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <motion.div
              className="inline-flex items-center space-x-3 rtl:space-x-reverse mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-egyptian-600 to-egyptian-800 rounded-xl flex items-center justify-center shadow-lg">
                <i className="fas fa-user text-white text-lg"></i>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 via-egyptian-600 to-gray-900 dark:from-white dark:via-egyptian-400 dark:to-white bg-clip-text text-transparent">
                {t("about.title")}
              </h2>
            </motion.div>
            <motion.div
              className="w-32 h-1 bg-gradient-to-r from-egyptian-500 via-egyptian-600 to-egyptian-700 mx-auto rounded-full shadow-lg"
              whileHover={{ scaleX: 1.2 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {t("about.description")}
              </p>

              {/* Enhanced Stats */}
              <div className="grid grid-cols-2 gap-6 pt-8">
                <motion.div
                  whileHover={{
                    scale: 1.05,
                    y: -5,
                    boxShadow: "0 20px 40px rgba(16, 52, 166, 0.15)",
                  }}
                  className="group relative text-center p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-egyptian-300 dark:hover:border-egyptian-600 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-egyptian-500/5 to-egyptian-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <motion.div
                      className="text-3xl font-bold bg-gradient-to-r from-egyptian-600 to-egyptian-800 bg-clip-text text-transparent mb-2"
                      whileHover={{ scale: 1.1 }}
                    >
                      3+
                    </motion.div>
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {t("about.stats.experience")}
                    </div>
                    <div className="w-8 h-1 bg-gradient-to-r from-egyptian-500 to-egyptian-600 mx-auto mt-2 rounded-full"></div>
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{
                    scale: 1.05,
                    y: -5,
                    boxShadow: "0 20px 40px rgba(16, 52, 166, 0.15)",
                  }}
                  className="group relative text-center p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-egyptian-300 dark:hover:border-egyptian-600 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-egyptian-500/5 to-egyptian-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <motion.div
                      className="text-3xl font-bold bg-gradient-to-r from-egyptian-600 to-egyptian-800 bg-clip-text text-transparent mb-2"
                      whileHover={{ scale: 1.1 }}
                    >
                      50+
                    </motion.div>
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {t("about.stats.projects")}
                    </div>
                    <div className="w-8 h-1 bg-gradient-to-r from-egyptian-500 to-egyptian-600 mx-auto mt-2 rounded-full"></div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Enhanced Skills */}
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.div
                className="flex items-center space-x-4 rtl:space-x-reverse mb-10"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-egyptian-600 to-egyptian-800 rounded-xl flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <i className="fas fa-code text-white text-lg"></i>
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-egyptian-600 to-gray-900 dark:from-white dark:via-egyptian-400 dark:to-white bg-clip-text text-transparent">
                    {t("about.skills")}
                  </h3>
                  <div className="w-16 h-1 bg-gradient-to-r from-egyptian-500 to-egyptian-600 rounded-full mt-1"></div>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {(
                  t("about.skillList", { returnObjects: true }) as string[]
                ).map((skill: string, index: number) => (
                  <motion.div
                    key={index}
                    variants={skillVariants}
                    whileHover={{
                      scale: 1.05,
                      y: -8,
                      boxShadow: "0 20px 40px rgba(16, 52, 166, 0.2)",
                    }}
                    className="group relative p-5 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-egyptian-300 dark:hover:border-egyptian-600 transition-all duration-300 overflow-hidden"
                  >
                    {/* Animated Background Pattern */}
                    <div className="absolute inset-0 opacity-5 group-hover:opacity-15 transition-opacity duration-300">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-egyptian-600 to-egyptian-800"
                        animate={{
                          backgroundPosition: ["0% 0%", "100% 100%"],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "linear",
                        }}
                        style={{
                          backgroundSize: "200% 200%",
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="relative flex items-center space-x-4 rtl:space-x-reverse">
                      <motion.div
                        className="w-8 h-8 flex items-center justify-center"
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        {skill === "HTML" && (
                          <i className="fab fa-html5 text-2xl text-orange-500"></i>
                        )}
                        {skill === "CSS" && (
                          <i className="fab fa-css3-alt text-2xl text-blue-500"></i>
                        )}
                        {skill === "Tailwind CSS" && (
                          <i className="fab fa-css3-alt text-2xl text-cyan-500"></i>
                        )}
                        {skill === "Bootstrap" && (
                          <i className="fab fa-bootstrap text-2xl text-purple-600"></i>
                        )}
                        {skill === "SASS" && (
                          <i className="fab fa-sass text-2xl text-pink-500"></i>
                        )}
                        {skill === "JavaScript" && (
                          <i className="fab fa-js-square text-2xl text-yellow-500"></i>
                        )}
                        {skill === "TypeScript" && (
                          <i className="fab fa-js-square text-2xl text-blue-600"></i>
                        )}
                        {skill === "React.js" && (
                          <i className="fab fa-react text-2xl text-cyan-400"></i>
                        )}
                        {skill === "Next.js" && (
                          <i className="fas fa-layer-group text-2xl text-gray-800 dark:text-white"></i>
                        )}
                        {/* Force refresh */}
                      </motion.div>
                      <span className="text-gray-800 dark:text-gray-200 font-semibold text-base">
                        {skill}
                      </span>
                    </div>

                    {/* Enhanced Hover Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-egyptian-500/10 via-egyptian-600/20 to-egyptian-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.8 }}
                    />

                    {/* Corner Accent */}
                    <motion.div
                      className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-br from-egyptian-400 to-egyptian-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ scale: 1.5 }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Enhanced Additional Info */}
          <motion.div variants={itemVariants} className="mt-20 text-center">
            <motion.div
              className="relative bg-gradient-to-br from-egyptian-50 via-white to-egyptian-100 dark:from-egyptian-900/30 dark:via-gray-800 dark:to-egyptian-800/30 rounded-3xl p-10 border border-egyptian-200/50 dark:border-egyptian-700/50 overflow-hidden"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(16, 52, 166, 0.15)",
              }}
            >
              {/* Background Elements */}
              <div className="absolute inset-0">
                <div className="absolute top-4 right-4 w-20 h-20 bg-egyptian-200 dark:bg-egyptian-800/30 rounded-full blur-2xl opacity-40"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-egyptian-300 dark:bg-egyptian-700/30 rounded-full blur-2xl opacity-30"></div>
              </div>

              <div className="relative">
                <motion.div
                  className="inline-flex items-center space-x-3 rtl:space-x-reverse mb-6"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-br from-egyptian-600 to-egyptian-800 rounded-xl flex items-center justify-center shadow-lg"
                    whileHover={{ rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <i className="fas fa-heart text-white text-lg"></i>
                  </motion.div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-egyptian-600 to-gray-900 dark:from-white dark:via-egyptian-400 dark:to-white bg-clip-text text-transparent">
                    {t("about.whyChooseMe")}
                  </h3>
                </motion.div>

                <motion.div
                  className="w-24 h-1 bg-gradient-to-r from-egyptian-500 via-egyptian-600 to-egyptian-700 mx-auto rounded-full mb-6"
                  whileHover={{ scaleX: 1.3 }}
                  transition={{ duration: 0.3 }}
                />

                <p className="text-gray-600 dark:text-gray-300 max-w-4xl mx-auto text-lg leading-relaxed">
                  {t("about.whyChooseMeDescription")}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
