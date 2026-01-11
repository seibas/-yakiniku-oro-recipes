

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ginger, Garlic, SoySauce, Sesame } from "./IngredientsSVG";

// Subtle animated steam wisps using SVG and Framer Motion
const SteamEffect = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: 0, zIndex: 0, pointerEvents: "none" }}>
    {[0, 1, 2].map((i) => (
      <motion.svg
        key={i}
        width="120" height="320" viewBox="0 0 60 160"
        style={{ position: "absolute", left: `${20 + i * 30}%`, bottom: 0, opacity: 0.22 + i * 0.08 }}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: -120, opacity: [0.18, 0.32, 0] }}
        transition={{ duration: 7 + i * 2, repeat: Infinity, delay: i * 1.2, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <path
          d="M30 160 Q35 120 20 100 Q5 80 30 60 Q55 40 40 20"
          stroke="#F5F1E8"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          style={{ filter: "blur(1.5px)" }}
        />
      </motion.svg>
    ))}
  </div>
);

const ingredientVariants = {
  animate: (i) => ({
    y: [0, -16, 0, 12, 0],
    x: [0, 8 * (i % 2 === 0 ? 1 : -1), 0, -8 * (i % 2 === 0 ? 1 : -1), 0],
    rotate: [0, 8, -8, 0],
    transition: {
      duration: 7 + i,
      repeat: Infinity,
      ease: "easeInOut",
      delay: i * 0.7,
    },
  }),
};

const FloatingIngredients = () => (
  <div className="floating-ingredients" aria-hidden="true">
    <motion.div
      style={{ position: "absolute", top: "18%", left: "12%" }}
      custom={0}
      variants={ingredientVariants}
      animate="animate"
    >
      <Ginger style={{ width: 56, height: 56, opacity: 0.85 }} />
    </motion.div>
    <motion.div
      style={{ position: "absolute", top: "30%", right: "14%" }}
      custom={1}
      variants={ingredientVariants}
      animate="animate"
    >
      <Garlic style={{ width: 48, height: 48, opacity: 0.8 }} />
    </motion.div>
    <motion.div
      style={{ position: "absolute", bottom: "18%", left: "22%" }}
      custom={2}
      variants={ingredientVariants}
      animate="animate"
    >
      <SoySauce style={{ width: 40, height: 64, opacity: 0.9 }} />
    </motion.div>
    <motion.div
      style={{ position: "absolute", bottom: "22%", right: "18%" }}
      custom={3}
      variants={ingredientVariants}
      animate="animate"
    >
      <Sesame style={{ width: 32, height: 32, opacity: 0.7 }} />
    </motion.div>
  </div>
);

const DecorativeCorners = () => (
  <>
    {/* Top left pattern */}
    <div className="corner-pattern top-left" aria-hidden="true" />
    {/* Top right pattern */}
    <div className="corner-pattern top-right" aria-hidden="true" />
    {/* Bottom left pattern */}
    <div className="corner-pattern bottom-left" aria-hidden="true" />
    {/* Bottom right pattern */}
    <div className="corner-pattern bottom-right" aria-hidden="true" />
  </>
);

const Landing = ({ onEnter }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="landing-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        role="main"
        aria-label="Yakiniku Sauce App Landing Page"
      >
        <DecorativeCorners />
        <div className="hero-bg" aria-hidden="true" />
        <SteamEffect />
        <FloatingIngredients />
        <motion.h1
          className="hero-title"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
        >
          秘伝のタレ
        </motion.h1>
        <motion.h2
          className="hero-subtitle"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          Artisanal Yakiniku Sauce Recipes
        </motion.h2>
        <motion.button
          className="cta-btn"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
          onClick={onEnter}
          tabIndex={0}
          aria-label="Enter Kitchen"
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onEnter();
            }
          }}
        >
          Enter Kitchen
        </motion.button>
        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.7, duration: 0.8 }}
        >
          Authentic recipes passed down through generations
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
};

export default Landing;
