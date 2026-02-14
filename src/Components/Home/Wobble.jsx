import React, { useState } from "react";
import { motion } from "motion/react";
import PropTypes from "prop-types";

/**
 * WobbleCard: A 3D interactive card that reacts to mouse movement
 *
 * Props:
 * - children: content inside the card
 * - containerClassName: custom class for outer container
 * - className: custom class for inner content
 */
export const WobbleCard = ({ children, containerClassName = "", className = "" }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (event) => {
    const { clientX, clientY } = event;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (clientX - (rect.left + rect.width / 2)) / 20;
    const y = (clientY - (rect.top + rect.height / 2)) / 20;
    setMousePosition({ x, y });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      style={{
        transform: isHovering
          ? `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0) scale3d(1, 1, 1)`
          : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
        transition: "transform 0.1s ease-out",
      }}
      className={`mx-auto w-full bg-indigo-800 relative rounded-2xl overflow-hidden ${containerClassName}`}
    >
      <div
        className="relative h-full overflow-hidden"
        style={{
          backgroundImage: "radial-gradient(88% 100% at top, rgba(255,255,255,0.5), rgba(255,255,255,0))",
          boxShadow:
            "0 10px 32px rgba(34, 42, 53, 0.12), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.05), 0 4px 6px rgba(34, 42, 53, 0.08), 0 24px 108px rgba(47, 48, 55, 0.10)",
        }}
      >
        <motion.div
          style={{
            transform: isHovering
              ? `translate3d(${-mousePosition.x}px, ${-mousePosition.y}px, 0) scale3d(1.03, 1.03, 1)`
              : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
            transition: "transform 0.1s ease-out",
          }}
          className={`h-full px-4 py-20 ${className}`}
        >
          <Noise />
          {children}
        </motion.div>
      </div>
    </motion.div>
  );
};

const Noise = () => (
  <div
    className="absolute inset-0 w-full h-full scale-[1.2] opacity-10"
    style={{
      maskImage: "radial-gradient(#fff, transparent, 75%)",
      backgroundImage: "url(/noise.webp)",
      backgroundSize: "30%",
    }}
  ></div>
);

WobbleCard.propTypes = {
  children: PropTypes.node.isRequired,
  containerClassName: PropTypes.string,
  className: PropTypes.string,
};
