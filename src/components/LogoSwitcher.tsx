import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo";
import LogoMinimal from "./LogoMinimal";
import LogoFuturistic from "./LogoFuturistic";
import LogoMR from "./LogoMR";

type LogoStyle = "standard" | "minimal" | "futuristic" | "mr";

interface LogoSwitcherProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const LogoSwitcher: React.FC<LogoSwitcherProps> = ({
  size = "md",
  className = "",
}) => {
  const [currentStyle, setCurrentStyle] = useState<LogoStyle>(() => {
    const saved = localStorage.getItem("logoStyle") as LogoStyle;
    return saved || "standard";
  });

  useEffect(() => {
    localStorage.setItem("logoStyle", currentStyle);
  }, [currentStyle]);

  const logoComponents = {
    standard: Logo,
    minimal: LogoMinimal,
    futuristic: LogoFuturistic,
    mr: LogoMR,
  };

  const CurrentLogo = logoComponents[currentStyle];

  const cycleLogo = () => {
    const styles: LogoStyle[] = ["standard", "minimal", "futuristic", "mr"];
    const currentIndex = styles.indexOf(currentStyle);
    const nextIndex = (currentIndex + 1) % styles.length;
    setCurrentStyle(styles[nextIndex]);
  };

  return (
    <motion.div
      className={`cursor-pointer ${className}`}
      onClick={cycleLogo}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title="Click to change logo style"
    >
      <CurrentLogo size={size} animated={true} />
    </motion.div>
  );
};

export default LogoSwitcher;
