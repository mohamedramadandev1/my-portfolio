import React from "react";
import { motion } from "framer-motion";
import { SkeletonBox, SkeletonText, SkeletonCard } from "./SkeletonElements";

const AboutSkeleton: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background elements skeleton - matching About component */}
      <div className="absolute inset-0">
        <SkeletonBox
          className="absolute top-20 right-20 w-32 h-32 rounded-full opacity-60 blur-3xl"
          width="8rem"
          height="8rem"
        />
        <SkeletonBox
          className="absolute bottom-20 left-20 w-40 h-40 rounded-full opacity-40 blur-3xl"
          width="10rem"
          height="10rem"
        />
        <SkeletonBox
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-30 blur-3xl"
          width="24rem"
          height="24rem"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section header skeleton - matching About component */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-3 mb-6">
              <SkeletonBox className="rounded-xl" width="48px" height="48px" />
              <SkeletonBox width="200px" height="3rem" rounded="lg" />
            </div>
            <SkeletonBox
              className="mx-auto"
              width="128px"
              height="4px"
              rounded="full"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About Content skeleton */}
            <div className="space-y-6">
              <SkeletonText lines={4} lineHeight="1.75rem" />

              {/* Enhanced Stats skeleton - matching 2x2 grid */}
              <div className="grid grid-cols-2 gap-6 pt-8">
                {Array.from({ length: 4 }).map((_, index) => (
                  <SkeletonCard key={index}>
                    <div className="text-center space-y-4">
                      <SkeletonBox
                        className="mx-auto"
                        width="60px"
                        height="60px"
                        rounded="full"
                      />
                      <SkeletonBox
                        className="mx-auto"
                        width="80px"
                        height="2rem"
                        rounded="lg"
                      />
                      <SkeletonBox
                        className="mx-auto"
                        width="120px"
                        height="1rem"
                        rounded="sm"
                      />
                    </div>
                  </SkeletonCard>
                ))}
              </div>
            </div>

            {/* Skills section skeleton - matching About component */}
            <div className="space-y-8">
              <div className="flex items-center space-x-3">
                <SkeletonBox
                  className="rounded-xl"
                  width="48px"
                  height="48px"
                />
                <SkeletonBox width="120px" height="2rem" rounded="lg" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 9 }).map((_, index) => (
                  <SkeletonCard key={index}>
                    <div className="flex items-center space-x-4">
                      <SkeletonBox width="40px" height="40px" rounded="full" />
                      <SkeletonBox
                        width="100px"
                        height="1.25rem"
                        rounded="sm"
                      />
                    </div>
                  </SkeletonCard>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSkeleton;
