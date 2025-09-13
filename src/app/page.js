// src/app/page.js
"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
      </main>
    </div>
  );
};

export default Home;