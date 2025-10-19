import React from "react";
import { motion } from "framer-motion";

interface LogoFuturisticProps {
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
  showText?: boolean;
}

const LogoFuturistic: React.FC<LogoFuturisticProps> = ({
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

  return (
    <motion.div
      className={`flex items-center space-x-2 rtl:space-x-reverse ${className}`}
      whileHover={animated ? { scale: 1.05 } : {}}
      transition={{ duration: 0.2 }}
    >
      {/* Futuristic Logo Icon */}
      <motion.div
        className={`${sizeClasses[size]} relative`}
        whileHover={animated ? { rotateY: 180 } : {}}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{ perspective: "1000px" }}
      >
        {/* Holographic Container */}
        <div className="w-full h-full relative">
          {/* Main Container with Holographic Effect */}
          <motion.div
            className="w-full h-full rounded-lg relative overflow-hidden"
            animate={
              animated
                ? {
                    background: [
                      "linear-gradient(45deg, #1034A6, #1d4ed8, #3b82f6)",
                      "linear-gradient(45deg, #1d4ed8, #3b82f6, #1034A6)",
                      "linear-gradient(45deg, #3b82f6, #1034A6, #1d4ed8)",
                      "linear-gradient(45deg, #1034A6, #1d4ed8, #3b82f6)",
                    ],
                  }
                : {}
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              backgroundSize: "300% 300%",
            }}
          >
            {/* Animated Grid Pattern */}
            {animated && (
              <motion.div
                className="absolute inset-0 opacity-20"
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundImage: `
                    linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%),
                    linear-gradient(0deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)
                  `,
                  backgroundSize: "20px 20px",
                }}
              />
            )}

            {/* Central Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* MR with Futuristic Style */}
                <motion.div
                  className="text-white font-black relative"
                  style={{
                    fontSize:
                      size === "sm"
                        ? "7px"
                        : size === "md"
                        ? "9px"
                        : size === "lg"
                        ? "11px"
                        : "13px",
                    fontFamily: "monospace",
                    textShadow: "0 0 10px rgba(255,255,255,0.8)",
                    letterSpacing: "0.5px",
                  }}
                  animate={
                    animated
                      ? {
                          textShadow: [
                            "0 0 10px rgba(255,255,255,0.8)",
                            "0 0 20px rgba(255,255,255,1)",
                            "0 0 10px rgba(255,255,255,0.8)",
                          ],
                        }
                      : {}
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  MR
                </motion.div>

                {/* Scanning Line Effect */}
                {animated && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 1,
                    }}
                    style={{
                      height: "1px",
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  />
                )}
              </div>
            </div>

            {/* Corner Indicators */}
            <div className="absolute top-1 left-1 w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
            <div
              className="absolute top-1 right-1 w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <div
              className="absolute bottom-1 left-1 w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute bottom-1 right-1 w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
              style={{ animationDelay: "1.5s" }}
            ></div>

            {/* Energy Rings */}
            {animated && (
              <>
                <motion.div
                  className="absolute inset-0 border border-cyan-400/30 rounded-lg"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute inset-0 border border-cyan-400/20 rounded-lg"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                />
              </>
            )}
          </motion.div>

          {/* Floating Energy Particles */}
          {animated && (
            <>
              <motion.div
                className="absolute -top-1 -right-1 w-1 h-1 bg-cyan-400 rounded-full"
                animate={{
                  y: [0, -3, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-1 -left-1 w-0.5 h-0.5 bg-cyan-300 rounded-full"
                animate={{
                  y: [0, 3, 0],
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.7,
                }}
              />
            </>
          )}
        </div>
      </motion.div>

      {/* Enhanced Text with Glitch Effect */}
      {showText && (
        <motion.div
          className="flex flex-col"
          initial={animated ? { opacity: 0, x: -10 } : {}}
          animate={animated ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.span
            className={`font-bold text-gray-900 dark:text-white ${textSizes[size]} leading-tight tracking-tight relative`}
            whileHover={
              animated
                ? {
                    color: "#1034A6",
                    textShadow: "0 0 10px rgba(16, 52, 166, 0.5)",
                  }
                : {}
            }
            transition={{ duration: 0.2 }}
          >
            Mohamed
            {animated && (
              <motion.span
                className="absolute inset-0 text-cyan-400 opacity-0"
                animate={{
                  opacity: [0, 0.3, 0],
                  x: [0, 1, 0],
                }}
                transition={{
                  duration: 0.1,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              >
                Mohamed
              </motion.span>
            )}
          </motion.span>
          <motion.span
            className={`font-semibold text-egyptian-600 dark:text-egyptian-400 ${textSizes[size]} leading-tight -mt-1 tracking-tight relative`}
            whileHover={
              animated
                ? {
                    color: "#1d4ed8",
                    textShadow: "0 0 10px rgba(29, 78, 216, 0.5)",
                  }
                : {}
            }
            transition={{ duration: 0.2 }}
          >
            Ramadan
            {animated && (
              <motion.span
                className="absolute inset-0 text-cyan-400 opacity-0"
                animate={{
                  opacity: [0, 0.3, 0],
                  x: [0, -1, 0],
                }}
                transition={{
                  duration: 0.1,
                  repeat: Infinity,
                  repeatDelay: 3,
                  delay: 0.1,
                }}
              >
                Ramadan
              </motion.span>
            )}
          </motion.span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default LogoFuturistic;
