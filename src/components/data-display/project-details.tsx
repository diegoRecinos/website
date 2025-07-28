'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

import { ProjectDetails as ProjectDetailsType } from '@/lib/types';
import { mergeClasses } from '@/lib/utils';
import Typography from '@/components/general/typography';
import Link from '@/components/navigation/link';
import Tag from '@/components/data-display/tag';
import Card from '@/components/layout/card';

type ProjectDetailsProps = ProjectDetailsType & {
  layoutType: 'default' | 'reverse';
};

const ProjectDetails = ({
  name,
  description,
  technologies,
  url,
  previewImage,
  previewVideo,
  layoutType = 'default',
}: ProjectDetailsProps) => {
  const [isHovering, setIsHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (previewVideo && videoRef.current) {
      setIsHovering(true);
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (previewVideo && videoRef.current) {
      setIsHovering(false);
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };
  return (
    <Card className="mx-auto flex w-full max-w-6xl flex-col md:flex-row">
      {/* Image */}
      <div
        className={mergeClasses(
          'flex items-center justify-center border-gray-100 bg-gray-50 p-8 dark:bg-gray-200  md:w-1/2 lg:p-12',
          layoutType === 'default'
            ? ' md:border-r'
            : 'md:order-last  md:border-l'
        )}
      >
        <Link noCustomization href={url} externalLink>
          <div 
            className="relative overflow-hidden rounded-lg"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Image
              src={previewImage}
              alt={`${name} preview`}
              className={`shadow-lg transition-all duration-500 md:hover:scale-105 ${
                isHovering && previewVideo ? 'opacity-0' : 'opacity-100'
              }`}
              style={{ objectFit: 'cover' }}
            />
            {previewVideo && (
              <video
                ref={videoRef}
                className={`absolute top-0 left-0 shadow-lg transition-all duration-500 ${
                  isHovering ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ 
                  width: 'auto', 
                  height: 'auto',
                  maxWidth: '100%',
                  maxHeight: '100%'
                }}
                muted
                loop
                playsInline
              >
                <source src={previewVideo} type="video/mp4" />
              </video>
            )}
          </div>
        </Link>
      </div>

      {/* Content */}
      <div
        className={mergeClasses(
          'flex flex-col gap-6 p-8 md:w-1/2 lg:p-12',
          layoutType === 'default' ? '' : 'md:order-first'
        )}
      >
        <Typography variant="subtitle" className="font-semibold text-gray-900">
          {name}
        </Typography>
        <Typography>{description}</Typography>
        <div className="flex flex-wrap gap-2">
          {technologies?.map((technology, index) => (
            <Tag key={index} label={technology} />
          ))}
        </div>
        <Link
          href={url}
          noCustomization
          className="self-start rounded-lg p-1.5 hover:bg-gray-50 [&_svg]:stroke-gray-500"
          externalLink
        >
          <ExternalLink />
        </Link>
      </div>
    </Card>
  );
};

export default ProjectDetails;
