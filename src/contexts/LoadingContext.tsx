import React, { createContext, useContext, useState, useEffect } from "react";

interface LoadingContextType {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  loadingSections: {
    hero: boolean;
    about: boolean;
    projects: boolean;
    contact: boolean;
    header: boolean;
    footer: boolean;
  };
  setSectionLoading: (
    section: keyof LoadingContextType["loadingSections"],
    loading: boolean
  ) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (context === undefined) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};

interface LoadingProviderProps {
  children: React.ReactNode;
}

export const LoadingProvider: React.FC<LoadingProviderProps> = ({
  children,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingSections, setLoadingSections] = useState({
    hero: true,
    about: true,
    projects: true,
    contact: true,
    header: true,
    footer: true,
  });

  const setSectionLoading = (
    section: keyof typeof loadingSections,
    loading: boolean
  ) => {
    setLoadingSections((prev) => ({
      ...prev,
      [section]: loading,
    }));
  };

  // Simulate loading states for different sections
  useEffect(() => {
    const timers = [
      setTimeout(() => setSectionLoading("header", false), 500),
      setTimeout(() => setSectionLoading("hero", false), 1000),
      setTimeout(() => setSectionLoading("about", false), 1500),
      setTimeout(() => setSectionLoading("projects", false), 2000),
      setTimeout(() => setSectionLoading("contact", false), 2500),
      setTimeout(() => setSectionLoading("footer", false), 3000),
    ];

    // Set overall loading to false after all sections are loaded
    const overallTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3500);

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      clearTimeout(overallTimer);
    };
  }, []);

  const value: LoadingContextType = {
    isLoading,
    setIsLoading,
    loadingSections,
    setSectionLoading,
  };

  return (
    <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
  );
};
