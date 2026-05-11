/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import { Intro, StyleShowcase } from "./components/home/Showcase";
import { Gallery, Artists } from "./components/home/GalleryArtists";
import { Stats, BookingCTA, Footer } from "./components/layout/FooterSections";
import VideoSection from "./components/home/VideoSection";
import { StudioExperience, Testimonials } from "./components/home/ExperienceTestimonials";
import FloatingInk from "./components/ui/FloatingInk";
import Preloader from "./components/common/Preloader";

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId) {
          const target = document.querySelector(targetId);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-brand-accent selection:text-white">
      <Preloader />
      <FloatingInk />
      <Navbar />
      
      <main>
        <Hero />
        <Intro />
        <StyleShowcase />
        <Gallery />
        <Artists />
        <Stats />
        <VideoSection />
        <StudioExperience />
        <Testimonials />
        <BookingCTA />
      </main>

      <Footer />
    </div>
  );
}
