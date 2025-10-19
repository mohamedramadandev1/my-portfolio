import React from "react";
import { SkeletonBox } from "./SkeletonElements";

const HeaderSkeleton: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo skeleton */}
          <div className="flex items-center space-x-3">
            <SkeletonBox width="40px" height="40px" rounded="lg" />
            <div className="hidden sm:block space-y-1">
              <SkeletonBox width="120px" height="1rem" rounded="sm" />
              <SkeletonBox width="100px" height="0.875rem" rounded="sm" />
            </div>
          </div>

          {/* Desktop Navigation skeleton - matching nav items */}
          <nav className="hidden md:flex items-center space-x-8">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonBox
                key={index}
                width="80px"
                height="40px"
                rounded="lg"
              />
            ))}
          </nav>

          {/* Theme and language toggles skeleton */}
          <div className="flex items-center space-x-4">
            <SkeletonBox width="40px" height="40px" rounded="lg" />
            <SkeletonBox width="40px" height="40px" rounded="lg" />

            {/* Mobile menu button skeleton */}
            <div className="md:hidden">
              <SkeletonBox width="24px" height="24px" rounded="sm" />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default HeaderSkeleton;
