import "./ScrollUp.css";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import scrollUpArrow from "../assets/arrowUp.svg";

function ScrollUp() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      className="scroll-up"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={t("scrollToTop")}
    >
      <img src={scrollUpArrow} alt="" />
    </button>
  );
}

export default ScrollUp;
