import React, { useState } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo";
import LogoMinimal from "./LogoMinimal";
import LogoFuturistic from "./LogoFuturistic";

const LogoShowcase: React.FC = () => {
  const [selectedStyle, setSelectedStyle] = useState<
    "standard" | "minimal" | "futuristic"
  >("standard");

  const logoStyles = [
    { key: "standard", name: "Standard", component: Logo },
    { key: "minimal", name: "Minimal", component: LogoMinimal },
    { key: "futuristic", name: "Futuristic", component: LogoFuturistic },
  ] as const;

  const CurrentLogo =
    logoStyles.find((style) => style.key === selectedStyle)?.component || Logo;

  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            MR Logo Variations
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose from different MR logo styles to match your brand personality
          </p>
        </motion.div>

        {/* Style Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-2 shadow-lg">
            {logoStyles.map((style) => (
              <motion.button
                key={style.key}
                onClick={() => setSelectedStyle(style.key)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedStyle === style.key
                    ? "bg-egyptian-600 text-white shadow-lg"
                    : "text-gray-600 dark:text-gray-300 hover:text-egyptian-600 dark:hover:text-egyptian-400"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {style.name}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Logo Display */}
        <div className="flex flex-col items-center space-y-8">
          {/* Large Logo */}
          <motion.div
            key={selectedStyle}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-12 shadow-xl"
          >
            <CurrentLogo size="xl" animated={true} />
          </motion.div>

          {/* Size Variations */}
          <div className="flex flex-wrap justify-center gap-8">
            {(["sm", "md", "lg"] as const).map((size) => (
              <motion.div
                key={`${selectedStyle}-${size}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"
              >
                <CurrentLogo size={size} animated={true} />
              </motion.div>
            ))}
          </div>

          {/* Icon Only Version */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"
          >
            <CurrentLogo size="lg" animated={true} showText={false} />
          </motion.div>
        </div>

        {/* Style Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {logoStyles.find((style) => style.key === selectedStyle)?.name}{" "}
              Style
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {selectedStyle === "standard" &&
                "A balanced MR design with subtle animations and professional appeal. Perfect for corporate and business contexts."}
              {selectedStyle === "minimal" &&
                "Clean and geometric MR with sophisticated animations. Ideal for modern, minimalist brands and tech companies."}
              {selectedStyle === "futuristic" &&
                "High-tech MR design with holographic effects and glitch animations. Perfect for cutting-edge technology and innovation brands."}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LogoShowcase;
