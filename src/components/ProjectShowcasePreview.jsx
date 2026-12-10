import React, { useState } from 'react';
import { ProjectWireframe } from './ProjectWireframes';

export function ProjectShowcasePreview({ project, tall = false }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!project.screenshots || project.screenshots.length === 0) {
    return <ProjectWireframe projectId={project.id} />;
  }

  const current = project.screenshots[activeIdx] || project.screenshots[0];

  return (
    <div className="space-y-2.5">
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#121212] ${
          tall ? 'h-56 sm:h-72' : 'h-44 sm:h-48'
        }`}
      >
        <img
          src={current.src}
          alt={`${project.title} — ${current.label}`}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#121212]/80 to-transparent pointer-events-none" />
        <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded-md bg-[#121212]/85 border border-[#2F2F2F] text-[10px] font-mono text-[#FD6F00]">
          {current.label}
        </span>
      </div>

      {project.screenshots.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {project.screenshots.map((shot, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={shot.src}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
                className={`px-2.5 py-1 rounded-md text-[10px] font-mono transition-colors border ${
                  isActive
                    ? 'bg-[#FD6F00] text-white border-[#FD6F00]'
                    : 'bg-[#121212] text-[#959595] border-[#2A2A2A] hover:text-white'
                }`}
              >
                {shot.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
