import React from "react";
import { motion } from "framer-motion";
import { SkeletonBox, SkeletonText, SkeletonCard } from "./SkeletonElements";

const ProjectsSkeleton: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden">
      {/* Background elements skeleton - matching Projects component */}
      <div className="absolute inset-0">
        <SkeletonBox
          className="absolute top-20 right-20 w-40 h-40 rounded-full opacity-60 blur-3xl"
          width="10rem"
          height="10rem"
        />
        <SkeletonBox
          className="absolute bottom-20 left-20 w-32 h-32 rounded-full opacity-40 blur-3xl"
          width="8rem"
          height="8rem"
        />
        <SkeletonBox
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-30 blur-3xl"
          width="16rem"
          height="16rem"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {/* Section header skeleton - matching Projects component */}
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

          {/* Projects grid skeleton - matching md:grid-cols-2 lg:grid-cols-3 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index}>
                {/* Project image skeleton - matching h-52 */}
                <div className="relative overflow-hidden">
                  <SkeletonBox width="100%" height="208px" rounded="none" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <SkeletonBox width="60px" height="60px" rounded="full" />
                  </div>
                </div>

                {/* Project content skeleton */}
                <div className="p-6 space-y-4">
                  <SkeletonBox width="80%" height="1.5rem" rounded="sm" />
                  <SkeletonText lines={2} lineHeight="1.25rem" />

                  {/* Tech stack skeleton */}
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 3 }).map((_, techIndex) => (
                      <SkeletonBox
                        key={techIndex}
                        width="60px"
                        height="24px"
                        rounded="full"
                      />
                    ))}
                  </div>

                  {/* Action buttons skeleton */}
                  <div className="flex gap-3 pt-4">
                    <SkeletonBox
                      className="rounded-lg"
                      width="100px"
                      height="40px"
                    />
                    <SkeletonBox
                      className="rounded-lg"
                      width="100px"
                      height="40px"
                    />
                  </div>
                </div>
              </SkeletonCard>
            ))}
          </div>

          {/* View more projects button skeleton */}
          <div className="text-center mt-12">
            <SkeletonBox
              className="rounded-xl mx-auto"
              width="200px"
              height="56px"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSkeleton;
