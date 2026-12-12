'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

import { ProjectDetails as ProjectDetailsType } from '@/lib/types';
import Typography from '@/components/general/typography';
import Link from '@/components/navigation/link';
import Tag from '@/components/data-display/tag';
import Card from '@/components/layout/card';

type ProjectDetailsProps = ProjectDetailsType & {
  layoutType?: 'default' | 'reverse';
};

const ProjectDetails = ({
  name,
  description,
  technologies,
  url,
  previewImage,
  previewVideo,
}: ProjectDetailsProps) => {
  const [isHovering, setIsHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (previewVideo && videoRef.current) {
      setIsHovering(true);
      videoRef.current.play().catch(() => {});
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
    <Card className="flex h-full min-h-[540px] flex-col overflow-hidden rounded-t-none rounded-b-xl">
      {/* Media */}
      <div className="border-b border-gray-100 bg-gray-50 dark:border-gray-200/20 dark:bg-gray-200">
        <Link noCustomization href={url} externalLink={url !== '/'}>
          <div
            className="relative aspect-video w-full overflow-hidden"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Image
              src={previewImage}
              alt={`${name} preview`}
              className={`h-full w-full object-cover transition-all duration-300 md:hover:scale-[1.02] ${
                isHovering && previewVideo ? 'opacity-0' : 'opacity-100'
              }`}
            />
            {previewVideo && (
              <video
                ref={videoRef}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  isHovering ? 'opacity-100' : 'opacity-0'
                }`}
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
      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex flex-col gap-3">
          <Typography variant="subtitle" className="font-semibold text-gray-900">
            {name}
          </Typography>
          <Typography className="text-sm">{description}</Typography>
        </div>

        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
            {technologies?.map((technology, index) => (
              <Tag key={index} label={technology} className="px-3 py-1 text-xs" />
            ))}
          </div>
          {url && url !== '/' && (
            <Link
              href={url}
              noCustomization
              className="self-start rounded-lg p-1.5 hover:bg-gray-50 [&_svg]:stroke-gray-500 dark:hover:bg-gray-200"
              externalLink
              aria-label={`Open ${name}`}
            >
              <ExternalLink className="h-5 w-5" />
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ProjectDetails;
