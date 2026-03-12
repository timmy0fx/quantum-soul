'use client';

import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      
      // Ring follows with slight delay/smoothness
      if (ringRef.current) {
        // In the original it was an animation loop, but we can use CSS transition 
        // as defined in globals.css or a simple raf for smoother feel.
        // For now, simpler:
        ringRef.current.style.left = `${mouseX}px`;
        ringRef.current.style.top = `${mouseY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef}></div>
      <div id="cursor-ring" ref={ringRef}></div>
    </>
  );
}
