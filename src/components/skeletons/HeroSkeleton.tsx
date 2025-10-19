import React from "react";
import { motion } from "framer-motion";
import { SkeletonBox, SkeletonText } from "./SkeletonElements";

const HeroSkeleton: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {/* Background elements skeleton - matching Hero component */}
      <div className="absolute inset-0">
        <SkeletonBox
          className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full opacity-20 blur-3xl"
          width="8rem"
          height="8rem"
        />
        <SkeletonBox
          className="absolute bottom-1/3 right-1/3 w-24 h-24 rounded-full opacity-15 blur-3xl"
          width="6rem"
          height="6rem"
        />
        <SkeletonBox
          className="absolute top-1/2 right-1/4 w-16 h-16 rounded-lg opacity-10 blur-3xl"
          width="4rem"
          height="4rem"
        />
        <SkeletonBox
          className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full opacity-20 blur-3xl"
          width="10rem"
          height="10rem"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Welcome badge skeleton - matching exact size and style */}
          <div className="mb-6 flex justify-center">
            <SkeletonBox
              className="rounded-full px-8 py-4"
              width="280px"
              height="48px"
            />
          </div>

          {/* Main title skeleton - matching text sizes */}
          <div className="mb-8 space-y-4">
            {/* Name skeleton - text-5xl sm:text-6xl lg:text-7xl */}
            <SkeletonBox
              className="mx-auto"
              width="500px"
              height="5rem"
              rounded="lg"
            />
            {/* Title skeleton - smaller than name */}
            <SkeletonBox
              className="mx-auto"
              width="350px"
              height="4rem"
              rounded="lg"
            />
          </div>

          {/* Description skeleton - matching max-w-2xl */}
          <div className="mb-12 max-w-2xl mx-auto">
            <SkeletonText lines={2} lineHeight="1.5rem" />
          </div>

          {/* Action buttons skeleton - matching button sizes */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <SkeletonBox className="rounded-lg" width="160px" height="56px" />
            <SkeletonBox className="rounded-lg" width="160px" height="56px" />
          </div>

          {/* Scroll indicator skeleton */}
          <div className="flex flex-col items-center space-y-2">
            <SkeletonBox width="60px" height="1rem" rounded="sm" />
            <SkeletonBox className="rounded-full" width="24px" height="40px" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSkeleton;
