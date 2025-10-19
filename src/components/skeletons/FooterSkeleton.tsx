import React from "react";
import { motion } from "framer-motion";
import { SkeletonBox, SkeletonText, SkeletonButton } from "./SkeletonElements";

const FooterSkeleton: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Logo and description skeleton */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <SkeletonBox width="40px" height="40px" rounded="lg" />
                <div className="space-y-1">
                  <SkeletonBox width="120px" height="1rem" rounded="sm" />
                  <SkeletonBox width="100px" height="0.875rem" rounded="sm" />
                </div>
              </div>
              <SkeletonText lines={2} lineHeight="1.25rem" />
            </div>

            {/* Social links skeleton */}
            <div className="space-y-4">
              <SkeletonBox width="100px" height="1.25rem" rounded="sm" />
              <div className="flex space-x-4">
                {Array.from({ length: 5 }).map((_, index) => (
                  <SkeletonBox
                    key={index}
                    width="40px"
                    height="40px"
                    rounded="full"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom section skeleton */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <SkeletonBox width="200px" height="1rem" rounded="sm" />
              <div className="flex items-center space-x-4">
                <SkeletonButton size="sm" />
                <SkeletonButton size="sm" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSkeleton;
