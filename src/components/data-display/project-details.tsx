'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ExternalLink, FolderGit2, Users } from 'lucide-react';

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
  previewImages,
  previewVideo,
  collaborators,
}: ProjectDetailsProps) => {
  const [isHovering, setIsHovering] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const images = previewImages?.length
    ? previewImages
    : previewImage
      ? [previewImage]
      : [];

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % images.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [images.length]);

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
    <Card className="flex h-[640px] flex-col overflow-hidden rounded-t-none rounded-b-xl">
      {/* Media */}
      <div className="border-b border-gray-100 bg-gray-50 dark:border-gray-200/20 dark:bg-gray-200">
        <Link noCustomization href={url} externalLink={url !== '/'}>
          <div
            className="relative aspect-video w-full overflow-hidden"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {images.length > 0 ? (
              images.map((img, idx) => (
                <Image
                  key={idx}
                  src={img}
                  alt={`${name} preview ${idx + 1}`}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 md:hover:scale-[1.02] ${
                    isHovering && previewVideo
                      ? 'opacity-0'
                      : idx === activeImageIndex
                        ? 'opacity-100'
                        : 'opacity-0'
                  }`}
                />
              ))
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-gray-100 to-gray-200 text-gray-500 dark:from-gray-200 dark:to-gray-300">
                <FolderGit2 className="h-8 w-8 opacity-70" />
                <span className="text-xs font-medium tracking-wide uppercase opacity-75">
                  Preview Coming Soon
                </span>
              </div>
            )}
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
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex min-h-0 flex-col gap-3">
          <Typography variant="subtitle" className="font-semibold text-gray-900">
            {name}
          </Typography>
          <Typography className="line-clamp-4 text-sm">{description}</Typography>
        </div>

        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
            {technologies?.map((technology, index) => (
              <Tag key={index} label={technology} className="px-3 py-1 text-xs" />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {url && url !== '/' && (
              <Link
                href={url}
                noCustomization
                className="rounded-lg p-1.5 hover:bg-gray-50 [&_svg]:stroke-gray-500 dark:hover:bg-gray-200"
                externalLink
                aria-label={`Open ${name}`}
              >
                <ExternalLink className="h-5 w-5" />
              </Link>
            )}
            {collaborators && (
              <span className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-gray-500">
                <Users className="h-4 w-4" />
                <span>
                  {collaborators} {collaborators === 1 ? 'collaborator' : 'collaborators'}
                </span>
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProjectDetails;
