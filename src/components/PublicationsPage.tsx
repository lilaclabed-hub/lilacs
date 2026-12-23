import React from 'react';

export const PublicationsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] py-8 sm:py-12 pb-24">
      <div className="max-w-[1200px] w-full mx-auto px-6 sm:px-8 space-y-6">
        <div className="pt-2">
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-stone-900 tracking-tight leading-tight">
            Publications
          </h1>
        </div>

        <div className="pb-2 border-b border-[#e9e1e4]">
          <div className="publication-source">
            <a
              href="https://scholar.google.com/citations?user=awkmUXgAAAAJ&hl=ko&oi=ao"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[25px] font-semibold text-[#9c5e76] hover:underline"
            >
              <span>Google Scholar</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
