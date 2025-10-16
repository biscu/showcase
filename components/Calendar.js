"use client"
import { useState, useRef } from 'react';
import { motion, useDragControls } from 'framer-motion';

export default function CalendarComponent() {
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isRotated, setIsRotated] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [currentSlot, setCurrentSlot] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const dragControls = useDragControls();
  const containerRef = useRef(null);

  const hours = Array.from({ length: 3 }, (_, i) => i + 9);
  const SLOT_HEIGHT = 100;
  const SLOT_WIDTH = 300;
  const BOX_HEIGHT = 80;
  const BOX_WIDTH = 280;
  const VERTICAL_PADDING = (SLOT_HEIGHT - BOX_HEIGHT) / 2;
  const HORIZONTAL_PADDING = (SLOT_WIDTH - BOX_WIDTH) / 2;

  const handlePointerDown = (e) => {
    setIsRotated(true);
    dragControls.start(e);
  };

  const handleDragEnd = (event, info) => {
    setIsDragging(false);
    setIsRotated(false);
    setHoveredSlot(null);
    
    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const relativeY = info.point.y - containerRect.top - window.scrollY;
      
      const newSlot = Math.round((relativeY - VERTICAL_PADDING) / SLOT_HEIGHT);
      const clampedSlot = Math.max(0, Math.min(newSlot, hours.length - 1));
      
      setCurrentSlot(clampedSlot);
    }
  };

  const handleDrag = (event, info) => {
    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const relativeY = info.point.y - containerRect.top - window.scrollY;
      
      // Check if cursor is within the grid bounds
      if (relativeY < 0 || relativeY > hours.length * SLOT_HEIGHT) {
        setHoveredSlot(null);
        return;
      }
      
      const newSlot = Math.floor(relativeY / SLOT_HEIGHT);
      const clampedSlot = Math.max(0, Math.min(newSlot, hours.length - 1));
      
      setHoveredSlot(clampedSlot);
    }
  };

  return (
    <div className="flex items-center justify-center p-8">
      <div className="relative" ref={containerRef}>
        <div className="relative">
          {hours.map((hour, index) => (
            <div
              key={hour}
              className={`relative border-t border-neutral-700 transition-colors duration-200 ${
                isDragging && hoveredSlot === index ? 'bg-neutral-800' : ''
              }`}
              style={{ height: `${SLOT_HEIGHT}px`, width: `${SLOT_WIDTH}px` }}
            >
              <div className="absolute -left-16 -top-2 text-neutral-600 text-sm font-medium">
                {hour}:00
              </div>
            </div>
          ))}
          <div className="relative border-t border-neutral-700">
            <div className="absolute -left-16 -top-2 text-neutral-600 text-sm font-medium">
              {hours[hours.length - 1] + 1}:00
            </div>
          </div>
        </div>

        <motion.div
          drag="y"
          dragControls={dragControls}
          dragMomentum={false}
          dragElastic={0}
          dragSnapToOrigin={false}
          dragConstraints={{
            top: VERTICAL_PADDING,
            bottom: (hours.length - 1) * SLOT_HEIGHT + VERTICAL_PADDING,
            left: 0,
            right: 0,
          }}
          onDragStart={() => setIsDragging(true)}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          onPointerDown={handlePointerDown}
          animate={{
            x: HORIZONTAL_PADDING,
            y: currentSlot * SLOT_HEIGHT + VERTICAL_PADDING,
            scale: isHovered && !isDragging ? 1.05 : 1,
            rotate: isRotated ? 5 : 0,
          }}
          transition={{
            y: {
              type: "spring",
              stiffness: 300,
              damping: 30,
            },
            scale: {
              type: "spring",
              stiffness: 300,
              damping: 30,
            },
            rotate: {
              type: "spring",
              stiffness: 300,
              damping: 30,
            },
          }}
          className="absolute left-0 top-0 border-neutral-600 bg-gradient-to-t from-neutral-700 to-neutral-800 rounded-lg shadow-lg cursor-pointer flex items-center justify-center"
          style={{ height: `${BOX_HEIGHT}px`, width: `${BOX_WIDTH}px` }}
        >
          <div className="text-white font-semibold text-sm">
            Team Meeting
          </div>
        </motion.div>
      </div>
    </div>
  );
}