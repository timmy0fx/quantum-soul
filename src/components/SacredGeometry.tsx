'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function SeedOfLife({ className = '' }: { className?: string }) {
  return (
    <motion.svg 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="0.3"
      className={`overflow-visible ${className}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
    >
      {[
        [50, 50], [50, 30], [67.32, 40], [67.32, 60], [50, 70], [32.68, 60], [32.68, 40]
      ].map(([cx, cy], i) => (
        <motion.circle 
          key={i} 
          cx={cx} cy={cy} r="20" 
          initial={{ pathLength: 0, opacity: 0, scale: 0.8, transformOrigin: '50% 50%' }}
          whileInView={{ pathLength: 1, opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 4, delay: i * 0.3, ease: "easeInOut" }}
        />
      ))}
      <motion.circle 
        cx="50" cy="50" r="40" 
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 5, delay: 2.5, ease: "easeInOut" }}
      />
      <motion.circle 
        cx="50" cy="50" r="42" strokeWidth="0.1" strokeDasharray="1 2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
        viewport={{ once: true }}
        transition={{ duration: 3, delay: 4 }}
      />
    </motion.svg>
  );
}

export function Merkaba({ className = '' }: { className?: string }) {
  // A 2D projection of a star tetrahedron
  const upTriangle = "50,15 85,75 15,75";
  const downTriangle = "50,85 15,25 85,25";

  return (
    <motion.svg 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="0.5"
      className={`overflow-visible ${className}`}
      animate={{ rotate: -360 }}
      transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
    >
      <motion.polygon 
        points={upTriangle} 
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 4, ease: "easeInOut" }}
      />
      <motion.polygon 
        points={downTriangle} 
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 4, delay: 1, ease: "easeInOut" }}
      />
      
      {/* Connecting inner lines to simulate 3D projection */}
      {[
        [50, 15, 50, 38], [85, 75, 50, 38], [15, 75, 50, 38],
        [50, 85, 50, 62], [15, 25, 50, 62], [85, 25, 50, 62]
      ].map(([x1, y1, x2, y2], i) => (
        <motion.line 
          key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.2" opacity="0.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 2 + i * 0.2 }}
        />
      ))}
      
      <circle cx="50" cy="50" r="46" strokeWidth="0.1" strokeDasharray="2 3" opacity="0.3" />
    </motion.svg>
  );
}

export function MetatronsCube({ className = '' }: { className?: string }) {
  // Simplified version: 13 circles of the Fruit of Life
  const r = 10;
  const centers = [
    [50, 50], // Center
    [50, 30], [67.32, 40], [67.32, 60], [50, 70], [32.68, 60], [32.68, 40], // Inner Star
    [50, 10], [84.64, 30], [84.64, 70], [50, 90], [15.36, 70], [15.36, 30] // Outer Star
  ];

  return (
    <motion.svg 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="0.2"
      className={`overflow-visible ${className}`}
      animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Circles */}
      {centers.map(([cx, cy], i) => (
        <motion.circle 
          key={`c-${i}`} cx={cx} cy={cy} r={r} 
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 2, delay: i * 0.1, ease: "backOut" }}
        />
      ))}
      
      {/* Draw connecting lines outward from center to simulate the cube (simplified for perf) */}
      <motion.g 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.3 }}
        viewport={{ once: true }}
        transition={{ duration: 4, delay: 2 }}
      >
        {centers.map(([x1, y1], i) => (
           centers.map(([x2, y2], j) => {
             if (i < j && (Math.abs(x1-x2) > 0.1 || Math.abs(y1-y2) > 0.1)) {
               // Only draw some connections to avoid too much clutter (e.g. only from center, or specific patterns)
               if (i === 0 || (j - i === 1) || (j - i === 6) ) {
                 return <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.1" />
               }
             }
             return null;
           })
        ))}
      </motion.g>
    </motion.svg>
  );
}
