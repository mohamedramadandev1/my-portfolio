import React from "react";
import { motion } from "framer-motion";

interface LogoMRProps {
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
  showText?: boolean;
}

const LogoMR: React.FC<LogoMRProps> = ({
  size = "md",
  animated = true,
  className = "",
  showText = true,
}) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  const textSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
    xl: "text-lg",
  };

  const mrFontSize =
    size === "sm"
      ? "8px"
      : size === "md"
      ? "10px"
      : size === "lg"
      ? "12px"
      : "14px";

  return (
    <motion.div
      className={`flex items-center space-x-3 rtl:space-x-reverse group cursor-pointer ${className}`}
      whileHover={animated ? { scale: 1.05 } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Enhanced MR Logo Icon */}
      <motion.div
        className={`${sizeClasses[size]} relative`}
        whileHover={animated ? { rotate: 8, scale: 1.1 } : {}}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        {/* Main Logo Container with Enhanced Gradient */}
        <div className="w-full h-full bg-gradient-to-br from-egyptian-600 via-egyptian-700 to-egyptian-800 rounded-xl shadow-2xl relative overflow-hidden border border-egyptian-500/20">
          {/* Animated Background Pattern */}
          {animated && (
            <motion.div
              className="absolute inset-0 opacity-30"
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
              style={{
                background:
                  "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)",
                backgroundSize: "200% 200%",
              }}
            />
          )}

          {/* Particle Effects */}
          {animated && (
            <>
              <motion.div
                className="absolute top-1 right-1 w-1 h-1 bg-white/80 rounded-full"
                animate={{
                  opacity: [0.4, 1, 0.4],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute bottom-1 left-1 w-0.5 h-0.5 bg-cyan-400/80 rounded-full"
                animate={{
                  opacity: [0.3, 0.8, 0.3],
                  scale: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              />
              <motion.div
                className="absolute top-1 left-1 w-0.5 h-0.5 bg-white/60 rounded-full"
                animate={{
                  opacity: [0.2, 0.6, 0.2],
                  scale: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
            </>
          )}

          {/* Enhanced MR Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <motion.div
                className="text-white font-black tracking-wide"
                style={{
                  fontSize: mrFontSize,
                  letterSpacing: "0.8px",
                }}
                animate={
                  animated
                    ? {
                        textShadow: [
                          "0 0 0px rgba(255,255,255,0)",
                          "0 0 12px rgba(255,255,255,0.6)",
                          "0 0 0px rgba(255,255,255,0)",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                MR
              </motion.div>

              {/* Energy Ring Effect */}
              {animated && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div
                    className="absolute w-4 h-4 border border-cyan-400/20 rounded-full"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                </motion.div>
              )}
            </div>
          </div>

          {/* Enhanced Glow Effect */}
          {animated && (
            <motion.div
              className="absolute inset-0 rounded-xl"
              animate={{
                boxShadow: [
                  "0 0 0px rgba(16, 52, 166, 0)",
                  "0 0 25px rgba(16, 52, 166, 0.4)",
                  "0 0 0px rgba(16, 52, 166, 0)",
                ],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* Scan Line Effect */}
          {animated && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut",
              }}
            />
          )}
        </div>

        {/* Enhanced Floating Accent */}
        {animated && (
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-full shadow-lg"
            animate={{
              y: [0, -4, 0],
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.7,
            }}
          />
        )}

        {/* Holographic Effect */}
        {animated && (
          <motion.div
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            animate={{
              background: [
                "linear-gradient(45deg, transparent, rgba(34, 211, 238, 0.1), transparent)",
                "linear-gradient(45deg, transparent, rgba(16, 52, 166, 0.1), transparent)",
                "linear-gradient(45deg, transparent, rgba(34, 211, 238, 0.1), transparent)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.div>

      {/* Enhanced Text with Better Styling */}
      {showText && (
        <motion.div
          className="flex flex-col"
          initial={animated ? { opacity: 0, x: -15 } : {}}
          animate={animated ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        >
          <motion.span
            className={`font-bold text-gray-900 dark:text-white ${textSizes[size]} leading-tight group-hover:text-egyptian-600 dark:group-hover:text-egyptian-400 transition-colors duration-300`}
            whileHover={animated ? { scale: 1.05 } : {}}
            transition={{ duration: 0.2 }}
          >
            Mohamed
          </motion.span>
          <motion.span
            className={`font-semibold bg-gradient-to-r from-cyan-500 to-cyan-600 bg-clip-text text-transparent ${textSizes[size]} leading-tight -mt-1 group-hover:from-egyptian-500 group-hover:to-egyptian-600 transition-all duration-300`}
            whileHover={animated ? { scale: 1.05 } : {}}
            transition={{ duration: 0.2 }}
          >
            Ramadan
          </motion.span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default LogoMR;
