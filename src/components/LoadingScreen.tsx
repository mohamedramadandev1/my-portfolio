import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useLoading } from "../contexts/LoadingContext";
import LogoMR from "./LogoMR";

const LoadingScreen: React.FC = () => {
  const { isLoading } = useLoading();
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing...");
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (!isLoading) return;

    const loadingSteps = [
      { progress: 15, text: "Initializing System...", icon: "⚙️" },
      { progress: 30, text: "Loading Assets...", icon: "📦" },
      { progress: 45, text: "Preparing Components...", icon: "🧩" },
      { progress: 60, text: "Optimizing Performance...", icon: "⚡" },
      { progress: 75, text: "Configuring Settings...", icon: "🔧" },
      { progress: 90, text: "Finalizing Setup...", icon: "🎯" },
      { progress: 100, text: "Ready!", icon: "✨" },
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < loadingSteps.length) {
        setCurrentStep(stepIndex);
        setLoadingProgress(loadingSteps[stepIndex].progress);
        setLoadingText(loadingSteps[stepIndex].text);

        // Trigger completion animation
        if (loadingSteps[stepIndex].progress === 100) {
          setIsComplete(true);
          controls.start({
            scale: [1, 1.1, 1],
            transition: { duration: 0.6, ease: "easeOut" },
          });
        }

        stepIndex++;
      } else {
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isLoading, controls]);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        {/* Dynamic gradient orbs with enhanced effects */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-egyptian-600/30 to-cyan-600/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.1, 0.5, 0.1],
            x: [0, 100, 0],
            y: [0, -60, 0],
            rotate: [0, 180, 360],
            background: [
              "radial-gradient(circle, rgba(16, 52, 166, 0.3), rgba(6, 182, 212, 0.3))",
              "radial-gradient(circle, rgba(6, 182, 212, 0.3), rgba(16, 52, 166, 0.3))",
              "radial-gradient(circle, rgba(16, 52, 166, 0.3), rgba(6, 182, 212, 0.3))",
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[32rem] h-[32rem] bg-gradient-to-br from-egyptian-500/30 to-cyan-500/30 rounded-full blur-3xl"
          animate={{
            scale: [1.4, 1, 1.4],
            opacity: [0.1, 0.5, 0.1],
            x: [0, -100, 0],
            y: [0, 80, 0],
            rotate: [360, 180, 0],
            background: [
              "radial-gradient(circle, rgba(6, 182, 212, 0.3), rgba(16, 52, 166, 0.3))",
              "radial-gradient(circle, rgba(16, 52, 166, 0.3), rgba(6, 182, 212, 0.3))",
              "radial-gradient(circle, rgba(6, 182, 212, 0.3), rgba(16, 52, 166, 0.3))",
            ],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Central pulsing orb */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-egyptian-400/20 to-cyan-400/20 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Enhanced floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-br from-egyptian-400/60 to-cyan-400/60 rounded-full"
            style={{
              left: `${5 + i * 5}%`,
              top: `${10 + i * 4}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              opacity: [0.2, 0.9, 0.2],
              scale: [0.3, 1.5, 0.3],
              rotate: [0, 360],
            }}
            transition={{
              duration: 5 + i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1,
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

        {/* Animated connection lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-egyptian-400/30 to-transparent"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + i * 8}%`,
              width: `${60 + i * 10}px`,
              transform: `rotate(${i * 15}deg)`,
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scaleX: [0, 1, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Floating geometric shapes */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className={`absolute ${
              i % 4 === 0
                ? "w-5 h-5 border-2 border-egyptian-400/50"
                : i % 4 === 1
                ? "w-4 h-4 bg-cyan-400/40"
                : i % 4 === 2
                ? "w-3 h-3 bg-egyptian-300/60"
                : "w-2 h-2 bg-gradient-to-r from-egyptian-400/50 to-cyan-400/50"
            } ${
              i % 4 === 0
                ? "rounded-full"
                : i % 4 === 1
                ? "rounded-lg"
                : i % 4 === 2
                ? "rounded-sm"
                : "rounded-full"
            }`}
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + i * 8}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 25, 0],
              rotate: [0, 180, 360],
              opacity: [0.2, 0.9, 0.2],
              scale: [0.5, 1.3, 0.5],
              boxShadow: [
                "0 0 0 rgba(16, 52, 166, 0)",
                "0 0 15px rgba(16, 52, 166, 0.3)",
                "0 0 0 rgba(16, 52, 166, 0)",
              ],
            }}
            transition={{
              duration: 7 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Interactive wave patterns */}
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`wave-${i}`}
            className="absolute w-full h-1 bg-gradient-to-r from-transparent via-egyptian-400/20 to-transparent"
            style={{
              top: `${30 + i * 20}%`,
              left: 0,
            }}
            animate={{
              x: ["-100%", "100%"],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "linear",
              delay: i * 1.5,
            }}
          />
        ))}

        {/* Dynamic light rays */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={`ray-${i}`}
            className="absolute w-px h-32 bg-gradient-to-b from-egyptian-400/30 to-transparent"
            style={{
              left: `${20 + i * 15}%`,
              top: "10%",
              transform: `rotate(${i * 15}deg)`,
            }}
            animate={{
              opacity: [0, 0.8, 0],
              scaleY: [0, 1, 0],
              rotate: [i * 15, i * 15 + 10, i * 15],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      <div className="text-center relative z-10 max-w-2xl mx-auto px-8">
        {/* Enhanced Logo with 3D effects */}
        <motion.div
          initial={{ scale: 0.3, opacity: 0, rotateY: -180, rotateX: -90 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0, rotateX: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-16 flex items-center justify-center"
        >
          <motion.div
            animate={{
              rotateY: [0, 5, -5, 0],
              rotateX: [0, 2, -2, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex items-center justify-center"
          >
            <LogoMR size="xl" animated={true} showText={false} />
          </motion.div>
        </motion.div>

        {/* Enhanced loading text with typewriter effect */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mb-16"
        >
          <motion.h2
            className="text-5xl font-bold text-white mb-6 bg-gradient-to-r from-egyptian-400 via-cyan-400 to-egyptian-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              backgroundSize: "200% 200%",
            }}
          >
            Mohamed Ramadan
          </motion.h2>

          <motion.div
            className="text-2xl text-gray-300 mb-4 min-h-[3rem] relative flex items-center justify-center"
            animate={{
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Loading step icon */}
            <motion.div
              key={`icon-${currentStep}`}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl mr-4"
            >
              {currentStep === 0 && "⚙️"}
              {currentStep === 1 && "📦"}
              {currentStep === 2 && "🧩"}
              {currentStep === 3 && "⚡"}
              {currentStep === 4 && "🔧"}
              {currentStep === 5 && "🎯"}
              {currentStep === 6 && "✨"}
            </motion.div>

            <motion.span
              key={loadingText}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="inline-block"
            >
              {loadingText}
            </motion.span>

            {/* Enhanced typing cursor effect */}
            <motion.span
              className="ml-2 text-egyptian-400 text-3xl"
              animate={{
                opacity: [1, 0, 1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              |
            </motion.span>
          </motion.div>

          {/* Enhanced Progress percentage with glow */}
          <motion.div
            className="text-5xl font-bold text-egyptian-400 relative"
            animate={controls}
            style={{
              textShadow: "0 0 30px rgba(16, 52, 166, 0.8)",
            }}
          >
            <motion.span
              key={loadingProgress}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {loadingProgress}%
            </motion.span>

            {/* Multi-layer glow effect */}
            <motion.div
              className="absolute inset-0 text-5xl font-bold text-egyptian-400 blur-sm opacity-60"
              animate={{
                opacity: [0.4, 0.8, 0.4],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {loadingProgress}%
            </motion.div>

            <motion.div
              className="absolute inset-0 text-5xl font-bold text-egyptian-400 blur-md opacity-30"
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {loadingProgress}%
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Enhanced loading spinner with multiple layers */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex justify-center mb-12"
        >
          <div className="relative w-28 h-28 flex items-center justify-center">
            {/* Outer glow ring */}
            <motion.div
              className="absolute w-28 h-28 border-4 border-egyptian-400/20 rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.7, 0.3],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Secondary glow ring */}
            <motion.div
              className="absolute w-24 h-24 border-2 border-cyan-400/30 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.5, 0.2],
                rotate: [360, 180, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Outer ring */}
            <motion.div
              className="absolute w-20 h-20 border-4 border-egyptian-800/50 border-t-egyptian-400 rounded-full"
              animate={{ rotate: 360 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Middle ring */}
            <motion.div
              className="absolute w-16 h-16 border-4 border-transparent border-r-cyan-400 rounded-full"
              animate={{ rotate: -360 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Inner ring */}
            <motion.div
              className="absolute w-12 h-12 border-4 border-transparent border-b-egyptian-300 rounded-full"
              animate={{ rotate: 360 }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Center pulsing dot with enhanced effects */}
            <motion.div
              className="absolute w-4 h-4 bg-gradient-to-r from-egyptian-400 to-cyan-400 rounded-full shadow-lg shadow-egyptian-400/50"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.8, 1, 0.8],
                boxShadow: [
                  "0 0 0 rgba(16, 52, 166, 0.5)",
                  "0 0 20px rgba(16, 52, 166, 0.8)",
                  "0 0 0 rgba(16, 52, 166, 0.5)",
                ],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Orbiting particles */}
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={`orbit-${i}`}
                className="absolute w-2 h-2 bg-egyptian-400/60 rounded-full"
                style={{
                  left: "50%",
                  top: "50%",
                  transformOrigin: "0 0",
                  marginLeft: "-4px",
                  marginTop: "-4px",
                }}
                animate={{
                  rotate: [0, 360],
                  x: [0, Math.cos((i * 60 * Math.PI) / 180) * 40],
                  y: [0, Math.sin((i * 60 * Math.PI) / 180) * 40],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3 + i * 0.2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Enhanced progress bar */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100%" }}
          transition={{ duration: 1, delay: 1.5 }}
          className="max-w-lg mx-auto mb-8"
        >
          <div className="w-full bg-gray-700/30 rounded-full h-3 overflow-hidden backdrop-blur-sm border border-gray-600/30">
            <motion.div
              className="h-full bg-gradient-to-r from-egyptian-400 via-cyan-400 to-egyptian-400 rounded-full relative"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                backgroundSize: "200% 200%",
                width: `${loadingProgress}%`,
              }}
            >
              {/* Progress bar glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-egyptian-400/60 to-cyan-400/60 rounded-full blur-sm"
                animate={{
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Progress bar shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            {/* Progress bar border glow */}
            <motion.div
              className="absolute inset-0 border-2 border-egyptian-400/30 rounded-full"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* Progress percentage indicator */}
          <motion.div
            className="text-center mt-2 text-sm text-gray-400"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {loadingProgress}% Complete
          </motion.div>
        </motion.div>

        {/* Enhanced loading progress dots with trail effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex justify-center space-x-4 mb-8"
        >
          {[0, 1, 2, 3, 4].map((index) => (
            <motion.div
              key={index}
              className="relative"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.2,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="w-4 h-4 bg-gradient-to-r from-egyptian-400 to-cyan-400 rounded-full shadow-lg relative z-10"
                animate={{
                  scale: [1, 1.8, 1],
                  opacity: [0.3, 1, 0.3],
                  y: [0, -15, 0],
                  boxShadow: [
                    "0 0 0 rgba(16, 52, 166, 0)",
                    "0 0 20px rgba(16, 52, 166, 0.5)",
                    "0 0 0 rgba(16, 52, 166, 0)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut",
                }}
              />

              {/* Pulse ring effect */}
              <motion.div
                className="absolute inset-0 w-4 h-4 border-2 border-egyptian-400/50 rounded-full"
                animate={{
                  scale: [1, 2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Loading stage indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="mb-6"
        >
          <div className="flex justify-center space-x-2">
            {["●", "●", "●", "●", "●"].map((dot, index) => (
              <motion.span
                key={index}
                className={`text-lg ${
                  index < Math.floor(loadingProgress / 20)
                    ? "text-egyptian-400"
                    : "text-gray-600"
                }`}
                animate={{
                  scale:
                    index < Math.floor(loadingProgress / 20) ? [1, 1.2, 1] : 1,
                  opacity:
                    index < Math.floor(loadingProgress / 20)
                      ? [0.7, 1, 0.7]
                      : 0.3,
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {dot}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Loading status indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-8 text-sm text-gray-400"
        >
          <motion.span
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {loadingProgress < 100
              ? "Please wait while we prepare your experience..."
              : "Almost ready! Finalizing your experience..."}
          </motion.span>
        </motion.div>

        {/* Enhanced completion celebration effect */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            {/* Celebration particles */}
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div
                key={`celebration-${i}`}
                className="absolute w-3 h-3 bg-gradient-to-r from-egyptian-400 to-cyan-400 rounded-full shadow-lg"
                style={{
                  left: "50%",
                  top: "50%",
                }}
                animate={{
                  x: [0, Math.cos((i * 22.5 * Math.PI) / 180) * 120],
                  y: [0, Math.sin((i * 22.5 * Math.PI) / 180) * 120],
                  opacity: [1, 0],
                  scale: [1, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.03,
                  ease: "easeOut",
                }}
              />
            ))}

            {/* Secondary celebration particles */}
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={`celebration-2-${i}`}
                className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-egyptian-400 rounded-full"
                style={{
                  left: "50%",
                  top: "50%",
                }}
                animate={{
                  x: [0, Math.cos((i * 45 * Math.PI) / 180) * 80],
                  y: [0, Math.sin((i * 45 * Math.PI) / 180) * 80],
                  opacity: [1, 0],
                  scale: [1, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.1 + 0.5,
                  ease: "easeOut",
                }}
              />
            ))}

            {/* Success checkmark with enhanced effects */}
            <motion.div
              className="text-8xl text-egyptian-400 relative"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              <motion.div
                animate={{
                  textShadow: [
                    "0 0 0 rgba(16, 52, 166, 0)",
                    "0 0 30px rgba(16, 52, 166, 0.8)",
                    "0 0 0 rgba(16, 52, 166, 0)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ✓
              </motion.div>

              {/* Checkmark glow effect */}
              <motion.div
                className="absolute inset-0 text-8xl text-egyptian-400 blur-sm opacity-50"
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ✓
              </motion.div>
            </motion.div>

            {/* Success message */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-20 text-2xl font-bold text-egyptian-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              Welcome to My Portfolio!
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
