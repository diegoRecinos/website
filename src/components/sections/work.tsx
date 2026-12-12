'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Tag from '@/components/data-display/tag';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import ProjectDetails from '@/components/data-display/project-details';
import { PROJECTS } from '@/lib/data';

const WorkSection = () => {
  const projectsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(PROJECTS.length / projectsPerPage);
  const startIndex = currentPage * projectsPerPage;
  const visibleProjects = PROJECTS.slice(startIndex, startIndex + projectsPerPage);

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const nextPage = () => {
    goToPage(currentPage === totalPages - 1 ? 0 : currentPage + 1);
  };

  const previousPage = () => {
    goToPage(currentPage === 0 ? totalPages - 1 : currentPage - 1);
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
        {/* Side Arrows (desktop) */}
        {totalPages > 1 && (
          <>
            <button
              type="button"
              onClick={previousPage}
              className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-gray/90 p-2.5 text-gray-900 shadow-md backdrop-blur-sm transition-colors hover:bg-gray-100 dark:border-gray-200/20 dark:bg-gray-100/90 dark:hover:bg-gray-200 lg:flex"
              aria-label="Previous projects"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextPage}
              className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-gray/90 p-2.5 text-gray-900 shadow-md backdrop-blur-sm transition-colors hover:bg-gray-100 dark:border-gray-200/20 dark:bg-gray-100/90 dark:hover:bg-gray-200 lg:flex"
              aria-label="Next projects"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Projects Display */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:px-14">
          {visibleProjects.map((project, index) => (
            <ProjectDetails
              key={startIndex + index}
              {...project}
            />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Projects pagination"
            className="mt-10 flex items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={previousPage}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-gray px-3 py-2 text-sm font-medium text-gray-900 shadow-sm transition-colors hover:bg-gray-100 dark:border-gray-200/20 dark:bg-gray-100 dark:hover:bg-gray-200"
              aria-label="Previous projects"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, index) => {
                const isActive = currentPage === index;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goToPage(index)}
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={`Go to page ${index + 1}`}
                    className={`h-9 min-w-[2.25rem] rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gray-900 text-gray dark:bg-gray-900 dark:text-gray-50'
                        : 'border border-gray-200 bg-gray text-gray-700 hover:bg-gray-100 dark:border-gray-200/20 dark:bg-gray-100 dark:text-gray-700 dark:hover:bg-gray-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={nextPage}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-gray px-3 py-2 text-sm font-medium text-gray-900 shadow-sm transition-colors hover:bg-gray-100 dark:border-gray-200/20 dark:bg-gray-100 dark:hover:bg-gray-200"
              aria-label="Next projects"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}
      </div>
    </Container>
  );
};

export default WorkSection;
