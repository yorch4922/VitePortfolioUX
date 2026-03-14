import React from 'react';
import { Card } from '../vibe/Card';
import { SkillBadge } from './SkillBadge';
import { Button } from './Button';

interface ProjectCardProps {
  category: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  category,
  title,
  description,
  tags,
  imageUrl,
  className = ''
}) => {
  return (
    <Card className={`p-10 ${className}`}>
      <div className="flex flex-col md:flex-row gap-10 items-center">
        {/* Left Column: Image */}
        <div className="w-full md:w-1/2 aspect-[4/3] bg-gray-100 rounded-[8px] overflow-hidden shadow-inner">
          {imageUrl ? (
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              Project Image
            </div>
          )}
        </div>

        {/* Right Column: Content */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 text-left">
          <div className="space-y-2">
            <span className="text-primary font-bold text-[14px] uppercase tracking-widest block">
              {category}
            </span>
            <h3 className="text-[24px] font-bold text-text-primary leading-tight">
              {title}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <SkillBadge key={tag}>{tag}</SkillBadge>
            ))}
          </div>

          <p className="text-text-secondary text-[16px] leading-relaxed">
            {description}
          </p>

          <div className="pt-2">
            <Button>View Project</Button>
          </div>
        </div>
      </div>
    </Card>
  );
};
