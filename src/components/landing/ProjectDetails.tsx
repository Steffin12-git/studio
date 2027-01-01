'use client';

import Image from 'next/image';
import type { Project } from '@/lib/data';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

// A simple markdown-to-HTML converter
function SimpleMarkdown({ content }: { content: string }) {
    const lines = content.trim().split('\n');
    let inList = false;
    const htmlLines = lines.map(line => {
      let processedLine = line.trim();
  
      // Handle headings
      if (processedLine.startsWith('### ')) {
        if (inList) {
          inList = false;
          return `</ul><h3>${processedLine.substring(4)}</h3>`;
        }
        return `<h3>${processedLine.substring(4)}</h3>`;
      }
      
      // Handle bold text
      processedLine = processedLine.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
      // Handle list items
      if (processedLine.startsWith('- ')) {
        const listItem = `<li>${processedLine.substring(2)}</li>`;
        if (!inList) {
          inList = true;
          return `<ul>${listItem}`;
        }
        return listItem;
      }
  
      // Handle paragraphs and line breaks
      if (inList) {
        inList = false;
        if (processedLine === '') return '</ul><br />';
        return `</ul><p>${processedLine}</p>`;
      }
      if (processedLine === '') return '<br />';
      return `<p>${processedLine}</p>`;
    });
  
    if (inList) {
      htmlLines.push('</ul>');
    }
  
    const htmlContent = htmlLines.join('');
  
    return (
      <div
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    );
}

export function ProjectDetails({ project }: { project: Project }) {
  const images = project.dashboardImage ? [project.dashboardImage].flat() : [];

  return (
    <Dialog>
      <DialogTrigger className="text-link py-1 before:absolute before:inset-0">
        View details<span className="sr-only"> of {project.title}</span>
      </DialogTrigger>
      <DialogContent className="flex max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl flex-col gap-0 rounded-lg p-0">
        <DialogHeader className="border-b p-6 pr-12 text-left">
          <DialogTitle className="text-xl font-bold leading-snug">{project.title}</DialogTitle>
          <DialogDescription>{project.tags.join(', ')}</DialogDescription>
        </DialogHeader>
        <div className="space-y-6 overflow-y-auto p-6">
          {images.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={`${project.title}, image ${index + 1} of ${images.length}`}
              width={0}
              height={0}
              sizes="(min-width: 768px) 768px, 100vw"
              className="h-auto w-full rounded-md border"
            />
          ))}
          <div className="leading-relaxed [&_br]:hidden [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-bold [&_li]:my-1.5 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-5">
            <SimpleMarkdown content={project.detailedDescription} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
