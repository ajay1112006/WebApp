"use client";

import React from 'react';
import dynamic from 'next/dynamic';

const DarkVeil = dynamic(() => import('./DarkVeil'), { ssr: false });

export default function StaffBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-auto">
      <DarkVeil 
        hueShift={0}
        noiseIntensity={0.06}
        scanlineIntensity={0}
        speed={0.4}
        scanlineFrequency={0}
        warpAmount={0.8}
        resolutionScale={1.0}
      />
      {/* Subtle overlay to soften the intense dark noise and give it depth alongside the liquid glass cards */}
      <div className="absolute inset-0 pointer-events-none bg-indigo-950/20 backdrop-blur-[1px]"></div>
    </div>
  );
}
