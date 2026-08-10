import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect } from "react";

const ScrollToTopButton = () => {
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
    const handleScroll = () => {
    if (window.scrollY > 20) {
        setIsVisible(true);
    } else {
        setIsVisible(false);
    }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
}, []);

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

return (
    <button
    className="top"
    onClick={scrollToTop}
    style={{
        display: isVisible ? "block" : "none",
        position: "fixed",
        bottom: "20px",
        right: "20px",
        padding: "10px 15px",
        background: "rgb(119, 119, 119)",
        color: " black",
        border: "none",
        borderRadius: "50px",
        cursor: "pointer",
        zIndex: "100",
    }}
    >
    <FontAwesomeIcon icon={faArrowUp} />
    </button>
);
};

export default ScrollToTopButton;
