"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DataSphereProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function DataSphere({ className, size = "md" }: DataSphereProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const sizeClasses = {
    sm: "w-48 h-48",
    md: "w-72 h-72",
    lg: "w-96 h-96",
  };

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / rect.width;
      const deltaY = (e.clientY - centerY) / rect.height;

      setRotation({
        x: deltaY * 15,
        y: deltaX * 15,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion]);

  // Generate orbital rings
  const rings = Array.from({ length: 3 }, (_, i) => ({
    id: i,
    delay: i * 0.5,
    duration: 15 + i * 5,
    size: 100 + i * 30,
    rotation: i * 60,
  }));

  // Generate nodes
  const nodes = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    angle: (i / 8) * 360,
    distance: 35 + (i % 3) * 10,
  }));

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex items-center justify-center",
        sizeClasses[size],
        className
      )}
      aria-hidden="true"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-radial from-data-blue/20 via-transparent to-transparent blur-2xl" />

      {/* Main sphere container */}
      <motion.div
        className="relative w-full h-full"
        style={{
          perspective: "1000px",
        }}
        animate={
          prefersReducedMotion
            ? {}
            : {
                rotateX: rotation.x,
                rotateY: rotation.y,
              }
        }
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {/* Core sphere */}
        <motion.div
          className="absolute inset-[20%] rounded-full bg-gradient-to-br from-data-blue via-data-blue-600 to-teal shadow-glow"
          animate={
            prefersReducedMotion
              ? {}
              : {
                  scale: [1, 1.05, 1],
                }
          }
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Inner highlight */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-tl from-transparent via-white/20 to-white/30" />
        </motion.div>

        {/* Orbital rings */}
        {rings.map((ring) => (
          <motion.div
            key={ring.id}
            className="absolute inset-0 rounded-full border border-data-blue/30"
            style={{
              transform: `rotateX(${ring.rotation}deg) rotateY(${ring.rotation / 2}deg)`,
            }}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    rotateZ: [0, 360],
                  }
            }
            transition={{
              duration: ring.duration,
              repeat: Infinity,
              ease: "linear",
              delay: ring.delay,
            }}
          />
        ))}

        {/* Data nodes */}
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              transform: `rotate(${node.angle}deg) translateX(${node.distance}%) rotate(-${node.angle}deg)`,
            }}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }
            }
            transition={{
              duration: 2 + node.id * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: node.id * 0.2,
            }}
          >
            <div
              className={cn(
                "w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2",
                node.id % 2 === 0 ? "bg-data-blue" : "bg-teal"
              )}
            />
          </motion.div>
        ))}

        {/* Connection lines (simplified) */}
        <svg className="absolute inset-0 w-full h-full opacity-30">
          {nodes.slice(0, 4).map((node, i) => {
            const nextNode = nodes[(i + 1) % 4];
            const x1 = 50 + Math.cos((node.angle * Math.PI) / 180) * node.distance * 0.4;
            const y1 = 50 + Math.sin((node.angle * Math.PI) / 180) * node.distance * 0.4;
            const x2 = 50 + Math.cos((nextNode.angle * Math.PI) / 180) * nextNode.distance * 0.4;
            const y2 = 50 + Math.sin((nextNode.angle * Math.PI) / 180) * nextNode.distance * 0.4;
            
            return (
              <motion.line
                key={`line-${i}`}
                x1={`${x1}%`}
                y1={`${y1}%`}
                x2={`${x2}%`}
                y2={`${y2}%`}
                stroke="url(#sphereGradient)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={prefersReducedMotion ? {} : { pathLength: [0, 1, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut",
                }}
              />
            );
          })}
          <defs>
            <linearGradient id="sphereGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F62FE" />
              <stop offset="100%" stopColor="#00B3A4" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
}

// Simpler floating data visualization
export function FloatingData({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  const items = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 8 + 4,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 4,
  }));

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)} aria-hidden="true">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className={cn(
            "absolute rounded-full",
            item.id % 2 === 0 ? "bg-data-blue/30" : "bg-teal/30"
          )}
          style={{
            width: item.size,
            height: item.size,
            left: `${item.x}%`,
            top: `${item.y}%`,
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  y: [0, -20, 0],
                  opacity: [0.3, 0.6, 0.3],
                }
          }
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

