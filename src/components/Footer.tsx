import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../hooks/useLanguage";
import LogoSwitcher from "./LogoSwitcher";

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { currentLanguage, toggleLanguage } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: "fab fa-github",
      url: "https://github.com/mohamedramadandev1",
      color: "hover:text-gray-300 hover:bg-gray-800",
      bgColor: "bg-gray-800/50",
    },
    {
      name: "LinkedIn",
      icon: "fab fa-linkedin",
      url: "https://linkedin.com/in/mohamedramadan",
      color: "hover:text-blue-400 hover:bg-blue-900/20",
      bgColor: "bg-blue-900/30",
    },
    {
      name: "Email",
      icon: "fas fa-envelope",
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=mohammed.ramadan.dev@gmail.com&su=Hello%20from%20Portfolio&body=Hi%20Mohamed,%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20get%20in%20touch.%0A%0ABest%20regards,",
      color: "hover:text-red-400 hover:bg-red-900/20",
      bgColor: "bg-red-900/30",
    },
    {
      name: "WhatsApp",
      icon: "fab fa-whatsapp",
      url: "https://wa.me/201124503261",
      color: "hover:text-green-400 hover:bg-green-900/20",
      bgColor: "bg-green-900/30",
    },
    {
      name: "Facebook",
      icon: "fab fa-facebook",
      url: "https://facebook.com/mohamedramadan",
      color: "hover:text-blue-500 hover:bg-blue-800/20",
      bgColor: "bg-blue-800/30",
    },
  ];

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

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black dark:from-black dark:via-gray-900 dark:to-gray-800 text-white overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-br from-egyptian-600/20 to-cyan-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 20, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-40 h-40 bg-gradient-to-br from-egyptian-500/20 to-cyan-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
            x: [0, -20, 0],
            y: [0, 15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-egyptian-400/10 to-cyan-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.1, 0.05],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating particles */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-gradient-to-br from-egyptian-400/30 to-cyan-400/30 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Grid pattern overlay */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="py-16"
        >
          {/* Main Footer Content */}
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Logo & Brand Section */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <LogoSwitcher size="md" />
              </div>

              {/* Made with Love */}
              <motion.div
                variants={itemVariants}
                className="mt-6 flex items-center justify-center lg:justify-start"
              >
                <motion.p
                  className="text-gray-500 text-sm flex items-center space-x-2 rtl:space-x-reverse"
                  whileHover={{ scale: 1.05 }}
                >
                  <span>Made with</span>
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-red-500"
                  >
                    ❤️
                  </motion.span>
                  <span>by Mohamed Ramadan</span>
                </motion.p>
              </motion.div>
            </motion.div>

            {/* Enhanced Social Links Section */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <motion.h3
                variants={itemVariants}
                className="text-xl font-bold mb-6 text-center lg:text-left relative"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {t("footer.followMe")}
                <motion.div
                  className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-egyptian-500 to-cyan-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </motion.h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.08,
                      y: -8,
                      rotateY: 5,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative p-4 ${social.bgColor} rounded-2xl border border-gray-700/50 backdrop-blur-sm transition-all duration-500 overflow-hidden cursor-pointer ${social.color}`}
                    initial={{ opacity: 0, y: 30, rotateX: -15 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                    }}
                  >
                    {/* Animated background gradient */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      animate={{
                        background: [
                          "linear-gradient(45deg, rgba(255,255,255,0.1), transparent, rgba(0,0,0,0.1))",
                          "linear-gradient(225deg, rgba(255,255,255,0.1), transparent, rgba(0,0,0,0.1))",
                          "linear-gradient(45deg, rgba(255,255,255,0.1), transparent, rgba(0,0,0,0.1))",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Floating particles on hover */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {Array.from({ length: 3 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-white/60 rounded-full"
                          style={{
                            left: `${20 + i * 30}%`,
                            top: `${20 + i * 20}%`,
                          }}
                          animate={{
                            y: [0, -10, 0],
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </motion.div>

                    {/* Icon */}
                    <div className="relative z-10 flex flex-col items-center space-y-2">
                      <motion.i
                        className={`${social.icon} text-2xl group-hover:scale-125 transition-all duration-500`}
                        whileHover={{
                          rotate: [0, -10, 10, 0],
                          filter: "drop-shadow(0 0 10px rgba(255,255,255,0.5))",
                        }}
                      />
                      <motion.span
                        className="text-xs font-semibold text-white/90 group-hover:text-white transition-all duration-300"
                        whileHover={{ y: -2 }}
                      >
                        {social.name}
                      </motion.span>
                    </div>

                    {/* Glowing border effect */}
                    <motion.div
                      className="absolute inset-0 border-2 border-white/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
                      animate={{
                        boxShadow: [
                          "0 0 0 rgba(255,255,255,0.3)",
                          "0 0 20px rgba(255,255,255,0.4)",
                          "0 0 0 rgba(255,255,255,0.3)",
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Ripple effect on click */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      whileTap={{
                        scale: [1, 1.1, 1],
                        opacity: [0, 0.3, 0],
                      }}
                      transition={{ duration: 0.3 }}
                      style={{
                        background:
                          "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)",
                      }}
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Enhanced Controls Section */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <motion.h3
                variants={itemVariants}
                className="text-xl font-bold mb-6 text-center lg:text-left relative"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                {t("footer.controls")}
                <motion.div
                  className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-egyptian-500 to-cyan-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                />
              </motion.h3>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-4 justify-center lg:justify-start">
                {/* Enhanced Language Toggle */}
                <motion.button
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.08,
                    y: -5,
                    rotateY: 5,
                    boxShadow: "0 15px 35px rgba(16, 52, 166, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleLanguage}
                  className="group relative px-6 py-4 text-sm font-semibold text-gray-300 hover:text-white bg-gradient-to-br from-gray-800/60 to-gray-900/60 hover:from-egyptian-600/30 hover:to-egyptian-700/30 border border-gray-700/50 hover:border-egyptian-500/70 rounded-2xl transition-all duration-500 flex items-center justify-center space-x-3 rtl:space-x-reverse backdrop-blur-sm overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {/* Animated background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-egyptian-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      background: [
                        "linear-gradient(45deg, rgba(16, 52, 166, 0.1), rgba(6, 182, 212, 0.1))",
                        "linear-gradient(225deg, rgba(16, 52, 166, 0.1), rgba(6, 182, 212, 0.1))",
                        "linear-gradient(45deg, rgba(16, 52, 166, 0.1), rgba(6, 182, 212, 0.1))",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  <motion.i
                    className="fas fa-globe text-xl relative z-10"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      rotate: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      scale: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  />
                  <span className="relative z-10">
                    {currentLanguage === "en" ? "العربية" : "English"}
                  </span>

                  {/* Glowing effect */}
                  <motion.div
                    className="absolute inset-0 border-2 border-egyptian-500/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
                    animate={{
                      boxShadow: [
                        "0 0 0 rgba(16, 52, 166, 0.3)",
                        "0 0 20px rgba(16, 52, 166, 0.4)",
                        "0 0 0 rgba(16, 52, 166, 0.3)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.button>

                {/* Enhanced Back to Top */}
                <motion.button
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.08,
                    y: -5,
                    rotateY: 5,
                    boxShadow: "0 15px 35px rgba(16, 52, 166, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToTop}
                  className="group relative px-6 py-4 text-sm font-semibold text-gray-300 hover:text-white bg-gradient-to-br from-gray-800/60 to-gray-900/60 hover:from-egyptian-600/30 hover:to-egyptian-700/30 border border-gray-700/50 hover:border-egyptian-500/70 rounded-2xl transition-all duration-500 flex items-center justify-center space-x-3 rtl:space-x-reverse backdrop-blur-sm overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  {/* Animated background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-egyptian-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      background: [
                        "linear-gradient(45deg, rgba(16, 52, 166, 0.1), rgba(6, 182, 212, 0.1))",
                        "linear-gradient(225deg, rgba(16, 52, 166, 0.1), rgba(6, 182, 212, 0.1))",
                        "linear-gradient(45deg, rgba(16, 52, 166, 0.1), rgba(6, 182, 212, 0.1))",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  <motion.i
                    className="fas fa-arrow-up text-xl relative z-10"
                    animate={{
                      y: [0, -5, 0],
                      scale: [1, 1.1, 1],
                      filter: [
                        "drop-shadow(0 0 5px rgba(16, 52, 166, 0.3))",
                        "drop-shadow(0 0 15px rgba(16, 52, 166, 0.5))",
                        "drop-shadow(0 0 5px rgba(16, 52, 166, 0.3))",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <span className="relative z-10">Top</span>

                  {/* Glowing effect */}
                  <motion.div
                    className="absolute inset-0 border-2 border-egyptian-500/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
                    animate={{
                      boxShadow: [
                        "0 0 0 rgba(16, 52, 166, 0.3)",
                        "0 0 20px rgba(16, 52, 166, 0.4)",
                        "0 0 0 rgba(16, 52, 166, 0.3)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Enhanced Bottom Border with Advanced Design */}
          <motion.div
            variants={itemVariants}
            className="mt-16 pt-8 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {/* Animated gradient border */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-egyptian-500/50 to-transparent"
              animate={{
                background: [
                  "linear-gradient(90deg, transparent, rgba(16, 52, 166, 0.5), transparent)",
                  "linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.5), transparent)",
                  "linear-gradient(90deg, transparent, rgba(16, 52, 166, 0.5), transparent)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating particles above border */}
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-gradient-to-r from-egyptian-400 to-cyan-400 rounded-full"
                style={{
                  left: `${20 + i * 20}%`,
                  top: "-2px",
                }}
                animate={{
                  y: [0, -8, 0],
                  opacity: [0.3, 0.8, 0.3],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              />
            ))}

            <div className="flex flex-col sm:flex-row justify-between items-center space-y-6 sm:space-y-0">
              <motion.div
                variants={itemVariants}
                className="flex items-center space-x-2 rtl:space-x-reverse group"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.span
                  className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300"
                  whileHover={{ x: -2 }}
                >
                  ©
                </motion.span>
                <motion.span
                  className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300"
                  whileHover={{ x: 2 }}
                >
                  2024 Mohamed Ramadan. All rights reserved.
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
