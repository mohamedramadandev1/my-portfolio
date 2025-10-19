import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LoadingProvider, useLoading } from "./contexts/LoadingContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import LoadingScreen from "./components/LoadingScreen";
import {
  HeaderSkeleton,
  HeroSkeleton,
  AboutSkeleton,
  ProjectsSkeleton,
  ContactSkeleton,
  FooterSkeleton,
} from "./components/skeletons";
import "./i18n";

const AppContent: React.FC = () => {
  const { isLoading, loadingSections } = useLoading();

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loading-screen" />}
      </AnimatePresence>

      {/* Main App Content */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300"
          >
            <CustomCursor />

            {/* Header with skeleton */}
            <AnimatePresence mode="wait">
              {loadingSections.header ? (
                <HeaderSkeleton key="header-skeleton" />
              ) : (
                <Header key="header" />
              )}
            </AnimatePresence>

            <main>
              {/* Hero with skeleton */}
              <AnimatePresence mode="wait">
                {loadingSections.hero ? (
                  <HeroSkeleton key="hero-skeleton" />
                ) : (
                  <Hero key="hero" />
                )}
              </AnimatePresence>

              {/* About with skeleton */}
              <AnimatePresence mode="wait">
                {loadingSections.about ? (
                  <AboutSkeleton key="about-skeleton" />
                ) : (
                  <About key="about" />
                )}
              </AnimatePresence>

              {/* Projects with skeleton */}
              <AnimatePresence mode="wait">
                {loadingSections.projects ? (
                  <ProjectsSkeleton key="projects-skeleton" />
                ) : (
                  <Projects key="projects" />
                )}
              </AnimatePresence>

              {/* Contact with skeleton */}
              <AnimatePresence mode="wait">
                {loadingSections.contact ? (
                  <ContactSkeleton key="contact-skeleton" />
                ) : (
                  <Contact key="contact" />
                )}
              </AnimatePresence>
            </main>

            {/* Footer with skeleton */}
            <AnimatePresence mode="wait">
              {loadingSections.footer ? (
                <FooterSkeleton key="footer-skeleton" />
              ) : (
                <Footer key="footer" />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const App: React.FC = () => {
  useEffect(() => {
    // Initialize language from localStorage
    const savedLanguage = localStorage.getItem("language");
    if (savedLanguage) {
      document.documentElement.lang = savedLanguage;
      document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
    }

    // Initialize theme from localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  return (
    <ThemeProvider>
      <LoadingProvider>
        <AppContent />
      </LoadingProvider>
    </ThemeProvider>
  );
};

export default App;
