"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const videos = [
  "/video/video-placeholder.mp4",
  "/video/video-placeholder.mp4",
  "/video/video-placeholder.mp4",
];

export default function Reel() {

  return (
    <div className="flex justify-center mt-8 relative">
      {videos.map((src, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 1,
            delay: i * 0.1,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          style={{
            zIndex: videos.length - i,
            marginLeft: i === 0 ? 0 : "1rem", // overlap
          }}
          className="shadow-xl rounded-2xl overflow-hidden border border-white/20"
        >
          <video
            src={src}
            autoPlay
            loop
            muted
            playsInline
            className="w-[250px] h-[100px] object-cover"
          />
        </motion.div>
      ))}
    </div>
  );
}
