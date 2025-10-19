import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import ParticleBackground from "./ParticleBackground";
import TypingAnimation from "./TypingAnimation";

const Hero: React.FC = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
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

  const handleDownloadCV = () => {
    // In a real application, you would link to your actual CV
    const link = document.createElement("a");
    link.href = "/cv-mohamed-ramadan.pdf"; // Replace with actual CV path
    link.download = "Mohamed-Ramadan-CV.pdf";
    link.click();
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
      {/* Interactive Particle Background */}
      <ParticleBackground />

      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes with enhanced animations */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-egyptian-100 to-egyptian-200 dark:from-egyptian-900/40 dark:to-egyptian-800/40 rounded-full opacity-70 blur-sm shadow-lg"
        />
        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, -180, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-40 right-20 w-20 h-20 bg-gradient-to-br from-egyptian-200 to-egyptian-300 dark:from-egyptian-800/40 dark:to-egyptian-700/40 rounded-xl opacity-60 blur-sm shadow-lg"
        />
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-40 left-20 w-16 h-16 bg-gradient-to-br from-egyptian-300 to-egyptian-400 dark:from-egyptian-700/40 dark:to-egyptian-600/40 rounded-full opacity-70 blur-sm shadow-lg"
        />

        {/* Additional floating elements */}
        <motion.div
          animate={{
            y: [0, -40, 0],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute top-1/3 right-1/3 w-12 h-12 bg-gradient-to-br from-egyptian-400 to-egyptian-500 dark:from-egyptian-600/30 dark:to-egyptian-500/30 rounded-lg opacity-50 blur-sm"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, -25, 0],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          className="absolute bottom-1/3 right-1/4 w-14 h-14 bg-gradient-to-br from-egyptian-500 to-egyptian-600 dark:from-egyptian-500/30 dark:to-egyptian-400/30 rounded-full opacity-60 blur-sm"
        />

        {/* Enhanced Grid Pattern with animation */}
        <motion.div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231034A6' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-egyptian-200/20 to-egyptian-400/20 dark:from-egyptian-800/20 dark:to-egyptian-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gradient-to-r from-egyptian-300/20 to-egyptian-500/20 dark:from-egyptian-700/20 dark:to-egyptian-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Enhanced Welcome Message */}
          <motion.div variants={itemVariants} className="mb-6">
            <motion.span
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(16, 52, 166, 0.2)",
              }}
              className="inline-flex items-center px-8 py-4 glass-morphism text-egyptian-800 dark:text-egyptian-200 rounded-full text-sm font-semibold shadow-xl btn-magnetic relative overflow-hidden"
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-egyptian-500/10 to-egyptian-600/10"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
              />
              <motion.span
                animate={{
                  rotate: [0, 14, -8, 14, -4, 10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
                className="mr-3 text-xl relative z-10"
              >
                👋
              </motion.span>
              <span className="relative z-10">{t("hero.welcome")}</span>
            </motion.span>
          </motion.div>

          {/* Enhanced Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-8 leading-tight"
          >
            <motion.span
              className="block mb-2 relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.span
                className="inline-block"
                animate={{
                  textShadow: [
                    "0 0 0px rgba(16, 52, 166, 0)",
                    "0 0 20px rgba(16, 52, 166, 0.3)",
                    "0 0 0px rgba(16, 52, 166, 0)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {t("hero.name")}
              </motion.span>
            </motion.span>
            <motion.span
              className="block text-shimmer relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="inline-block"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <TypingAnimation
                  texts={[
                    t("hero.title"),
                    "Frontend Engineer",
                    "UI/UX Designer",
                  ]}
                  speed={100}
                  deleteSpeed={50}
                  pauseTime={2000}
                />
              </motion.div>
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            {t("hero.description")}
          </motion.p>

          {/* Enhanced Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-16"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 25px 50px rgba(16, 52, 166, 0.4)",
                y: -5,
              }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadCV}
              className="group relative px-12 py-5 bg-gradient-to-r from-egyptian-600 to-egyptian-700 hover:from-egyptian-700 hover:to-egyptian-800 text-white rounded-2xl font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-4 rtl:space-x-reverse overflow-hidden"
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              {/* Pulse effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-egyptian-500 to-egyptian-600 rounded-2xl opacity-0 group-hover:opacity-20"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0, 0.2, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.i
                className="fas fa-download text-xl relative z-10"
                whileHover={{ y: -3, rotate: 5 }}
                transition={{ duration: 0.2 }}
              ></motion.i>
              <span className="relative z-10">{t("hero.downloadCV")}</span>
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgb(16, 52, 166)",
                color: "white",
                y: -5,
                boxShadow: "0 25px 50px rgba(16, 52, 166, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
              className="group relative px-12 py-5 border-2 border-egyptian-600 text-egyptian-600 dark:text-egyptian-400 hover:bg-egyptian-600 hover:text-white dark:hover:text-white rounded-2xl font-semibold transition-all duration-300 flex items-center space-x-4 rtl:space-x-reverse backdrop-blur-sm bg-white/10 dark:bg-gray-900/10 overflow-hidden"
            >
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                animate={{
                  background: [
                    "linear-gradient(45deg, transparent, transparent)",
                    "linear-gradient(45deg, rgba(16, 52, 166, 0.1), rgba(16, 52, 166, 0.2))",
                    "linear-gradient(45deg, transparent, transparent)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.i
                className="fas fa-envelope text-xl relative z-10"
                whileHover={{ y: -3, rotate: -5 }}
                transition={{ duration: 0.2 }}
              ></motion.i>
              <span className="relative z-10">{t("hero.contactMe")}</span>
            </motion.button>
          </motion.div>

          {/* Enhanced Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex flex-col items-center space-y-3"
            >
              <motion.span
                className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wider uppercase"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {t("hero.scroll")}
              </motion.span>
              <motion.div
                className="w-8 h-12 border-2 border-egyptian-400 dark:border-egyptian-500 rounded-full flex justify-center relative overflow-hidden shadow-lg"
                whileHover={{
                  scale: 1.15,
                  boxShadow: "0 10px 25px rgba(16, 52, 166, 0.3)",
                }}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{
                    boxShadow: [
                      "0 0 0px rgba(16, 52, 166, 0)",
                      "0 0 20px rgba(16, 52, 166, 0.3)",
                      "0 0 0px rgba(16, 52, 166, 0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-2 h-6 bg-gradient-to-b from-egyptian-600 to-egyptian-800 rounded-full mt-1.5 relative z-10"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
