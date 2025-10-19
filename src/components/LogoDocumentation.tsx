import React from "react";
import { motion } from "framer-motion";
import Logo from "./Logo";
import LogoMinimal from "./LogoMinimal";
import LogoFuturistic from "./LogoFuturistic";

const LogoDocumentation: React.FC = () => {
  const logoVariants = [
    {
      name: "Standard MR Logo",
      component: Logo,
      description:
        "Professional and balanced design with subtle animations featuring the MR branding",
      features: [
        "MR text with gradient background",
        "Animated glow effects",
        "Floating accents",
        "Hover interactions",
      ],
      useCase:
        "Perfect for corporate websites, business portfolios, and professional contexts",
    },
    {
      name: "Minimal MR Logo",
      component: LogoMinimal,
      description:
        "Clean geometric design with sophisticated animations showcasing MR",
      features: [
        "Geometric MR patterns",
        "Corner accents",
        "Smooth rotations",
        "Energy rings",
      ],
      useCase:
        "Ideal for modern brands, tech companies, and minimalist designs",
    },
    {
      name: "Futuristic MR Logo",
      component: LogoFuturistic,
      description:
        "High-tech design with holographic and glitch effects for MR branding",
      features: [
        "Holographic MR gradients",
        "Scanning lines",
        "Energy particles",
        "Glitch effects",
      ],
      useCase:
        "Perfect for cutting-edge technology, innovation, and sci-fi themes",
    },
  ];

  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Logo Design System
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive logo system with multiple variations, animations,
            and interactive features
          </p>
        </motion.div>

        <div className="space-y-16">
          {logoVariants.map((variant, index) => {
            const LogoComponent = variant.component;
            return (
              <motion.div
                key={variant.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8"
              >
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  {/* Logo Display */}
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg text-center">
                      <LogoComponent size="xl" animated={true} />
                    </div>

                    {/* Size Variations */}
                    <div className="flex justify-center space-x-4">
                      {(["sm", "md", "lg"] as const).map((size) => (
                        <div
                          key={size}
                          className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-md"
                        >
                          <LogoComponent size={size} animated={true} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {variant.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg">
                        {variant.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {variant.features.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.4,
                              delay: featureIndex * 0.1,
                            }}
                            className="flex items-center space-x-2 rtl:space-x-reverse text-gray-600 dark:text-gray-300"
                          >
                            <div className="w-2 h-2 bg-egyptian-600 rounded-full"></div>
                            <span>{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Best Use Cases
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {variant.useCase}
                      </p>
                    </div>

                    {/* Technical Details */}
                    <div className="bg-white dark:bg-gray-900 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 dark:text-white mb-2">
                        Technical Implementation
                      </h5>
                      <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                        <p>• Built with React + TypeScript</p>
                        <p>• Framer Motion animations</p>
                        <p>• Tailwind CSS styling</p>
                        <p>• Responsive design</p>
                        <p>• Accessibility compliant</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Usage Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-egyptian-50 to-egyptian-100 dark:from-egyptian-900/20 dark:to-egyptian-800/20 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Usage Guidelines
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Do's
              </h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Use consistent sizing across your brand</li>
                <li>• Maintain proper spacing around the logo</li>
                <li>• Ensure good contrast on all backgrounds</li>
                <li>• Use animations sparingly for impact</li>
                <li>• Test on different devices and screen sizes</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Don'ts
              </h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Don't distort or stretch the logo</li>
                <li>• Don't use on busy backgrounds</li>
                <li>• Don't overuse animations</li>
                <li>• Don't change colors without brand approval</li>
                <li>• Don't make it too small to be readable</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LogoDocumentation;
