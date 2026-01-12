import { Injectable } from '@nestjs/common';

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  links?: { label: string; url: string }[];
  visibility: 'public' | 'private';
};

@Injectable()
export class ProjectsService {
  getProjects(): Project[] {
    return [
      {
        slug: 'sigma',
        title: 'Project Sigma',
        description:
          'Internal business software fully designed and developed by me. Code is private due to business constraints.',
        stack: ['TypeScript', 'Node.js', 'SQL', 'Docker'],
        visibility: 'private',
        links: [],
      },
      {
        slug: 'spartan',
        title: 'Spartan',
        description:
          'Personal project to practice backend architecture, API design, and maintainable code.',
        stack: ['TypeScript', 'Node.js', 'NestJS'],
        visibility: 'public',
        links: [{ label: 'GitHub', url: 'https://github.com/ayrton1907-art' }],
      },
    ];
  }
}
