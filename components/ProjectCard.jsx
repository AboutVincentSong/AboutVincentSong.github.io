import Link from "next/link";
import Image from "next/image";
import { Card, CardHeader } from './ui/card';
import { Github, Link2Icon } from 'lucide-react';
import { Badge } from './ui/badge';

export const ProjectCardWithTech = ({ project, variant = 'default' }) => {
  const isGallery = variant === 'gallery';

  return (
    <Card className={`group relative overflow-hidden border-border/70 bg-background/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${isGallery ? 'flex h-full flex-col' : ''}`}>
      <CardHeader className="p-0">
        <div className={`relative bg-secondary/70 ${isGallery ? 'aspect-[5/3] p-2' : 'h-[260px] sm:h-[280px] md:h-[320px] p-3'}`}>
          <div className={`relative h-full w-full rounded-md bg-background/80 shadow-sm ${isGallery ? 'p-1' : 'p-2'}`}>
            <div className="relative h-full w-full overflow-hidden">
              <Image
                className="rounded-lg object-contain transition-[transform,filter] duration-500 dark:brightness-[0.94] group-hover:scale-[1.02]"
                src={project.image}
                fill
                alt={project.name}
                priority
              />
            </div>
          </div>
          <div className={`absolute flex gap-x-3 ${isGallery ? 'bottom-4 right-4' : 'bottom-5 right-5'}`}>
            {project.link && (
              <Link 
                href={project.link} 
                className={`bg-primary text-primary-foreground ${isGallery ? 'h-9 w-9' : 'h-10 w-10'} rounded-full flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
                target="_blank"
                aria-label={`${project.name} live site`}
              >
                <Link2Icon size={isGallery ? 16 : 18} />
              </Link>
            )}
            {project.github && (
              <Link 
                href={project.github} 
                className={`bg-foreground text-background ${isGallery ? 'h-9 w-9' : 'h-10 w-10'} rounded-full flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
                target="_blank"
                aria-label={`${project.name} GitHub repository`}
              >
                <Github size={isGallery ? 16 : 18} />
              </Link>
            )}
          </div>
        </div>
      </CardHeader>

      <div className={`h-auto px-6 py-5 ${isGallery ? 'flex-1' : ''}`}>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <h4 className="text-xl font-semibold">{project.name}</h4>
          <Badge className="text-xs font-semibold uppercase tracking-wide">{project.category}</Badge>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>

        {project.techStack && (
          <div className={`flex flex-wrap ${isGallery ? 'gap-1.5' : 'gap-2'} mt-4`}>
            {project.techStack.map((tech, index) => (
              <div key={index} className={`flex items-center rounded-md border border-border/70 bg-secondary/70 ${isGallery ? 'gap-1 px-1.5 py-0.5' : 'gap-1 px-2 py-1'}`}>
                <Image
                  src={tech.src}
                  alt=""
                  aria-hidden="true"
                  width={isGallery ? 16 : 20}
                  height={isGallery ? 16 : 20}
                  className={`${isGallery ? 'h-4 w-4' : 'h-5 w-5'} object-contain`}
                />
                <span className={`${isGallery ? 'text-[11px]' : 'text-xs'} font-medium`}>{tech.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};

export default ProjectCardWithTech;
