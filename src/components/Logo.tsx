import React from "react";
import { motion } from "framer-motion";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({
  size = "md",
  animated = true,
  className = "",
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
      {/* Enhanced Logo Icon */}
      <motion.div
        className={`${sizeClasses[size]} relative`}
        whileHover={animated ? { rotate: 5 } : {}}
        transition={{ duration: 0.3 }}
      >
        {/* Main Logo Container */}
        <div className="w-full h-full bg-gradient-to-br from-egyptian-600 via-egyptian-700 to-egyptian-800 rounded-xl shadow-lg relative overflow-hidden">
          {/* Animated Background Pattern */}
          {animated && (
            <motion.div
              className="absolute inset-0 opacity-20"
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
                background:
                  "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)",
                backgroundSize: "200% 200%",
              }}
            />
          )}

          {/* MR Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="text-white font-bold"
              style={{
                fontSize:
                  size === "sm"
                    ? "8px"
                    : size === "md"
                    ? "10px"
                    : size === "lg"
                    ? "12px"
                    : "14px",
                letterSpacing: "0.5px",
              }}
              animate={
                animated
                  ? {
                      textShadow: [
                        "0 0 0px rgba(255,255,255,0)",
                        "0 0 10px rgba(255,255,255,0.5)",
                        "0 0 0px rgba(255,255,255,0)",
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
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1 right-1 w-1 h-1 bg-white/60 rounded-full"></div>
          <div className="absolute bottom-1 left-1 w-0.5 h-0.5 bg-white/40 rounded-full"></div>

          {/* Glow Effect */}
          {animated && (
            <motion.div
              className="absolute inset-0 rounded-xl"
              animate={{
                boxShadow: [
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
            />
          )}
        </div>

        {/* Floating Accent */}
        {animated && (
          <motion.div
            className="absolute -top-1 -right-1 w-2 h-2 bg-egyptian-400 rounded-full"
            animate={{
              y: [0, -3, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
        )}
      </motion.div>

      {/* Enhanced Text */}
      <motion.div
        className="flex flex-col"
        initial={animated ? { opacity: 0, x: -10 } : {}}
        animate={animated ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.span
          className={`font-bold text-gray-900 dark:text-white ${textSizes[size]} leading-tight`}
          whileHover={animated ? { color: "#1034A6" } : {}}
          transition={{ duration: 0.2 }}
        >
          Mohamed
        </motion.span>
        <motion.span
          className={`font-semibold text-egyptian-600 dark:text-egyptian-400 ${textSizes[size]} leading-tight -mt-1`}
          whileHover={animated ? { color: "#1d4ed8" } : {}}
          transition={{ duration: 0.2 }}
        >
          Ramadan
        </motion.span>
      </motion.div>
    </motion.div>
  );
};

export default Logo;
