import React from "react";
import { motion } from "framer-motion";

interface LogoMinimalProps {
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
  showText?: boolean;
}

const LogoMinimal: React.FC<LogoMinimalProps> = ({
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
      {/* Minimalist Logo Icon */}
      <motion.div
        className={`${sizeClasses[size]} relative`}
        whileHover={animated ? { rotate: 360 } : {}}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Geometric Design */}
        <div className="w-full h-full relative">
          {/* Main Square */}
          <motion.div
            className="w-full h-full bg-gradient-to-br from-egyptian-600 to-egyptian-800 rounded-lg shadow-lg"
            animate={
              animated
                ? {
                    boxShadow: [
                      "0 4px 15px rgba(16, 52, 166, 0.2)",
                      "0 8px 25px rgba(16, 52, 166, 0.4)",
                      "0 4px 15px rgba(16, 52, 166, 0.2)",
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
            {/* Inner Geometric Pattern */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* MR with geometric style */}
                <motion.div
                  className="text-white font-black"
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
                    letterSpacing: "0.5px",
                  }}
                  animate={
                    animated
                      ? {
                          filter: [
                            "drop-shadow(0 0 0px rgba(255,255,255,0))",
                            "drop-shadow(0 0 5px rgba(255,255,255,0.8))",
                            "drop-shadow(0 0 0px rgba(255,255,255,0))",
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

                {/* Corner Accents */}
                <div className="absolute -top-0.5 -left-0.5 w-1 h-1 bg-egyptian-300 rounded-full"></div>
                <div className="absolute -top-0.5 -right-0.5 w-1 h-1 bg-egyptian-300 rounded-full"></div>
                <div className="absolute -bottom-0.5 -left-0.5 w-1 h-1 bg-egyptian-300 rounded-full"></div>
                <div className="absolute -bottom-0.5 -right-0.5 w-1 h-1 bg-egyptian-300 rounded-full"></div>
              </div>
            </div>

            {/* Animated Border */}
            {animated && (
              <motion.div
                className="absolute inset-0 rounded-lg border-2 border-transparent"
                animate={{
                  borderColor: [
                    "rgba(255,255,255,0)",
                    "rgba(255,255,255,0.3)",
                    "rgba(255,255,255,0)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  background:
                    "linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent) border-box",
                  mask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
                  maskComposite: "exclude",
                }}
              />
            )}
          </motion.div>

          {/* Floating Elements */}
          {animated && (
            <>
              <motion.div
                className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-egyptian-400 rounded-full"
                animate={{
                  y: [0, -2, 0],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-1 -left-1 w-1 h-1 bg-egyptian-500 rounded-full"
                animate={{
                  y: [0, 2, 0],
                  opacity: [0.5, 0.8, 0.5],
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
        </div>
      </motion.div>

      {/* Enhanced Text */}
      {showText && (
        <motion.div
          className="flex flex-col"
          initial={animated ? { opacity: 0, x: -10 } : {}}
          animate={animated ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.span
            className={`font-bold text-gray-900 dark:text-white ${textSizes[size]} leading-tight tracking-tight`}
            whileHover={animated ? { color: "#1034A6" } : {}}
            transition={{ duration: 0.2 }}
          >
            Mohamed
          </motion.span>
          <motion.span
            className={`font-semibold text-egyptian-600 dark:text-egyptian-400 ${textSizes[size]} leading-tight -mt-1 tracking-tight`}
            whileHover={animated ? { color: "#1d4ed8" } : {}}
            transition={{ duration: 0.2 }}
          >
            Ramadan
          </motion.span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default LogoMinimal;
