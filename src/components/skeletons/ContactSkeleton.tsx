import React from "react";
import { motion } from "framer-motion";
import { SkeletonBox, SkeletonText, SkeletonCard } from "./SkeletonElements";

const ContactSkeleton: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background elements skeleton - matching Contact component */}
      <div className="absolute inset-0">
        <SkeletonBox
          className="absolute top-20 left-20 w-32 h-32 rounded-full opacity-60 blur-3xl"
          width="8rem"
          height="8rem"
        />
        <SkeletonBox
          className="absolute bottom-20 right-20 w-40 h-40 rounded-full opacity-40 blur-3xl"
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
          {/* Section header skeleton - matching Contact component */}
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

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact form skeleton - matching Contact component */}
            <SkeletonCard>
              <div className="space-y-6">
                {/* Form fields skeleton */}
                <div className="space-y-4">
                  <div>
                    <SkeletonBox width="60px" height="1rem" rounded="sm" />
                    <SkeletonBox
                      className="mt-2"
                      width="100%"
                      height="56px"
                      rounded="xl"
                    />
                  </div>
                  <div>
                    <SkeletonBox width="50px" height="1rem" rounded="sm" />
                    <SkeletonBox
                      className="mt-2"
                      width="100%"
                      height="56px"
                      rounded="xl"
                    />
                  </div>
                  <div>
                    <SkeletonBox width="70px" height="1rem" rounded="sm" />
                    <SkeletonBox
                      className="mt-2"
                      width="100%"
                      height="120px"
                      rounded="xl"
                    />
                  </div>
                </div>

                {/* Submit button skeleton */}
                <SkeletonBox
                  className="rounded-xl"
                  width="100%"
                  height="56px"
                />
              </div>
            </SkeletonCard>

            {/* Contact info and social links skeleton */}
            <div className="space-y-8">
              {/* Contact info card skeleton */}
              <SkeletonCard>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <SkeletonBox
                      className="rounded-full mr-4"
                      width="48px"
                      height="48px"
                    />
                    <SkeletonBox width="100px" height="1.5rem" rounded="lg" />
                  </div>

                  <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <SkeletonBox width="20px" height="20px" rounded="sm" />
                        <SkeletonBox width="150px" height="1rem" rounded="sm" />
                      </div>
                    ))}
                  </div>
                </div>
              </SkeletonCard>

              {/* Social links card skeleton */}
              <SkeletonCard>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <SkeletonBox
                      className="rounded-xl mr-4"
                      width="48px"
                      height="48px"
                    />
                    <SkeletonBox width="100px" height="1.5rem" rounded="lg" />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <div key={index} className="text-center space-y-2">
                        <SkeletonBox
                          className="mx-auto rounded-xl"
                          width="48px"
                          height="48px"
                        />
                        <SkeletonBox
                          className="mx-auto"
                          width="60px"
                          height="1rem"
                          rounded="sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </SkeletonCard>

              {/* Availability status skeleton */}
              <SkeletonCard>
                <div className="flex items-center space-x-3">
                  <SkeletonBox width="12px" height="12px" rounded="full" />
                  <SkeletonBox width="120px" height="1rem" rounded="sm" />
                </div>
                <SkeletonText lines={1} lineHeight="1.25rem" />
              </SkeletonCard>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSkeleton;
