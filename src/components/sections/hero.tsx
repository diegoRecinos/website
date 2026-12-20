import Image from 'next/image';
import { CheckCircle2, MapPin } from 'lucide-react';

import pfpgithub from 'public/images/pfp-github.jpg';
import pfp from 'public/images/pfp_2024_no_bg.png';
import pfpIcon from 'public/images/pfp-icon.png';
import originalPfp from 'public/images/original_crop.jpg';
import pfp_n from 'public/images/pfp_n.jpeg';

import SocialIcons from '@/components/data-display/social-icons';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';

const SPECIALTIES = [
  {
    title: 'Full-Stack Development',
    detail: '',
  },
  {
    title: 'Servers & DevOps',
    detail: '',
  },
  {
    title: 'Database Administration',
    detail: '',
  },
  {
    title: 'Backend & Systems',
    detail: '',
  },
];

const HeroSection = () => {
  return (
    <Container id="hero">
      <div className="flex flex-col gap-12 md:flex-row">
        {/* Image */}
        <div className="flex items-center justify-center md:order-last md:flex-grow md:justify-end">
          <div className="relative h-[300px] w-[280px] md:h-[360px] md:w-[320px]">
            <Image
              src={pfp_n}
              alt="Headshot"
              className="absolute z-10 h-[280px] w-[240px] border-8 border-gray max-md:left-5 md:left-0 md:top-0 md:h-[320px] md:w-[280px]"
              style={{ objectFit: 'cover' }}
            ></Image>
            <div className="absolute h-[280px] w-[280px] border-8 border-transparent bg-gray-200 max-md:top-5 md:bottom-0 md:right-0 md:h-[320px] md:w-[280px]"></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex max-w-3xl flex-grow flex-col justify-center gap-8 md:order-first md:items-start md:justify-center 2xl:gap-12">
          <div className="flex flex-col gap-3">
            <Typography variant="h1">
              Hi, I&apos;m Recinos{''}
            </Typography>
            <Typography>
              Software engineering student at José Simeón Cañas University (UCA)
            </Typography>
            <Typography>I make things work</Typography>
            <Typography>
              I build, deploy, and maintain reliable software systems end-to-end.
            </Typography>
            <ul className="mt-2 flex flex-col gap-2.5">
              {SPECIALTIES.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <Typography className="text-sm">
                    <span className="font-semibold text-gray-900">{item.title}</span>{' '}
                    {item.detail}
                  </Typography>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <MapPin className="stroke-gray-600" />
              <Typography>El Salvador</Typography>
            </div>

          </div>
          <SocialIcons />
        </div>
      </div>
    </Container>
  );
};

export default HeroSection;
