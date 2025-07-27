'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Tag from '@/components/data-display/tag';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import ProjectDetails from '@/components/data-display/project-details';
import { PROJECTS } from '@/lib/data';

const WorkSection = () => {
  const projectsPerPage = 4;
  const [currentPage, setCurrentPage] = useState(0);
  
  const totalPages = Math.ceil(PROJECTS.length / projectsPerPage);
  const startIndex = currentPage * projectsPerPage;
  const visibleProjects = PROJECTS.slice(startIndex, startIndex + projectsPerPage);

  const scrollToWork = () => {
  const section = document.getElementById("work");
    if (section) {
      section.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };



  const nextPage = () => {
    setCurrentPage((prev) => {
      const next = prev === totalPages - 1 ? 0 : prev + 1;
      setTimeout(scrollToWork, 100); 
      return next;
    });
  };

  const previousPage = () => {
    setCurrentPage((prev) => {
      const next = prev === 0 ? totalPages - 1 : prev - 1;
      setTimeout(scrollToWork, 100);
      return next;
    });
  };


  return (
    <Container id="work" className="bg-black">
      <div className="flex flex-col items-center gap-4">
        <div className="self-center">
          <Tag label="Work" />
        </div>
        <Typography variant="subtitle" className="max-w-xl text-center">
          Some of my projects I have built:
        </Typography>
      </div>

      <div className="relative mt-8">
        {/* Flechas en la parte superior del carrusel */}
        {totalPages > 1 && (
          <div className="flex justify-between items-center mb-4 px-4 sm:px-8">
            <button
              onClick={previousPage}
              className="bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              aria-label="Previous projects"
            >
              <ChevronLeft className="w-6 h-6" stroke="black" />
            </button>

            <button
              onClick={nextPage}
              className="bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              aria-label="Next projects"
            >
              <ChevronRight className="w-6 h-6" stroke="black" />
            </button>
          </div>
        )}

        {/* Projects Display */}
        <div className="overflow-hidden px-4 sm:px-12 lg:px-16">
          <div className="transition-transform duration-300 ease-in-out space-y-8">
            {visibleProjects.map((project, index) => (
              <ProjectDetails
                key={startIndex + index}
                {...project}
                layoutType={(startIndex + index) % 2 === 0 ? 'default' : 'reverse'}
              />
            ))}
          </div>
        </div>

        {/* Page Dots + Bottom Arrows */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-8">
            {/* Left arrow */}
            <button
              onClick={previousPage}
              className="bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              aria-label="Previous projects"
            >
              <ChevronLeft className="w-6 h-6" stroke="black" />
            </button>
            {/* Dots */}
            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentPage(index);
                    setTimeout(scrollToWork, 100);
                  }}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    currentPage === index ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
            {/* Right arrow */}
            <button
              onClick={nextPage}
              className="bg-white/80 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              aria-label="Next projects"
            >
              <ChevronRight className="w-6 h-6" stroke="black" />
            </button>
          </div>
        )}
      </div>
    </Container>
  );
};

export default WorkSection;
