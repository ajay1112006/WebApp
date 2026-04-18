"use client";

import React from 'react';
import dynamic from 'next/dynamic';

const LiquidEther = dynamic(() => import('./LiquidEther'), { ssr: false });

export default function StudentBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-auto">
      <LiquidEther
        colors={[ '#5227FF', '#FF9FFC', '#B497CF' ]} // Vibrant, bright, dynamic palette
        mouseForce={20}
        cursorSize={120}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.3}
        autoIntensity={1.8}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
      />
      <div className="absolute inset-0 pointer-events-none bg-black/20 backdrop-blur-[1px]"></div>
    </div>
  );
}
