'use client';
import Link from "next/link";
import { Button } from "./ui/button";
import { ChevronRightCircle } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import ProjectCard from '@/components/ProjectCard';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

const projectData = [
    {
        image: '/work/thedailybugle.png',
        category: 'Full-Stack',
        name: 'The Daily Bugle',
        description: 'A scalable web app for Authors/Readers to create, edit, and comment on articles, with search, categories, image uploads, and session tracking.',
        link: '',
        github: 'https://github.com/vsong15/The-Daily-Bugle',
        techStack: [
            { src: '/icons/javascript.png', label: 'JS' },
            { src: '/icons/nodejs.png', label: 'Node.js' },
            { src: '/icons/mongo.png', label: 'MongoDB' },
            { src: '/icons/docker.png', label: 'Docker' },
            { src: '/icons/kubernetes.png', label: 'K8s' },
            { src: '/icons/apache.png', label: 'Apache' },
        ],
    },
    {
        image: '/work/theCourseForum.png',
        category: 'Full-Stack',
        name: 'theCourseForum',
        description: 'Enhanced user experience by integrating new SIS API for 1,500+ courses and added documentation and testing.',
        link: 'https://thecourseforum.com/',
        github: 'https://github.com/thecourseforum/theCourseForum2',
        techStack: [
            { src: '/icons/Python.png', label: 'Python' },
            { src: '/icons/django.png', label: 'Django' },
            { src: '/icons/docker.png', label: 'Docker' },
            { src: '/icons/aws.png', label: 'AWS' },
            { src: '/icons/postgres.png', label: 'PostgreSQL' },
        ],
    },
    {
        image: '/work/tourGuide.png',
        category: 'Full-Stack',
        name: 'UVA Tour Guide App',
        description: 'Implemented Google Login/Maps API to provide 4,000+ first-year students access to campus location information.',
        link: 'https://project-a-03-4b98fe94a410.herokuapp.com/',
        github: 'https://github.com/vsong15/UVA-Tour-Guide-App',
        techStack: [
            { src: '/icons/Python.png', label: 'Python' },
            { src: '/icons/javascript.png', label: 'JavaScript' },
            { src: '/icons/django.png', label: 'Django' },
            { src: '/icons/postgres.png', label: 'PostgreSQL' },
            { src: '/icons/heroku.png', label: 'Heroku' },
        ],
    },
];

const Work = () => {
  const { theme } = useTheme();
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="relative py-16 xl:py-20">
      <div className="container mx-auto">
        <div className="max-w-[680px] mx-auto text-center mb-12 flex flex-col justify-center items-center">
          <h2 className="section-title mb-4"><ChevronRightCircle />Projects</h2>
          <p className="subtitle mb-8">
            Selected projects that show backend depth, production-style infrastructure, collaboration, and full-stack delivery.
          </p>
          <Link href='/projects'>
            <Button>All projects</Button>
          </Link>
        </div>

        <div className="xl:w-[1200px] mx-auto">
          <Swiper 
            className={`h-[500px] ${theme === 'dark' ? 'dark-slider-bullets' : ''}`}
            slidesPerView={1} 
            breakpoints={{ 640: { slidesPerView: 2 }}} 
            spaceBetween={30} 
            modules={[Pagination]} 
            pagination={{clickable: true}}
          >   
            {projectData.map((project, index) => (
              <SwiperSlide key={index}>
                <div className="cursor-pointer" onClick={() => setSelectedImage(project.image)}>
                  <ProjectCard project={project} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {selectedImage && (
        <Dialog open={true} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="w-[90vw] max-h-[90vh] max-w-6xl rounded-xl bg-white p-4 shadow-2xl dark:bg-gray-900">
            <DialogTitle className="sr-only">Project preview</DialogTitle>
            <DialogDescription className="sr-only">
              Enlarged preview image for the selected project.
            </DialogDescription>
            <div className="flex h-[80vh] w-full items-center justify-center overflow-hidden">
              <img src={selectedImage} alt="Enlarged project" className="max-h-[80vh] max-w-full rounded-xl object-contain" />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  )
}

export default Work;
