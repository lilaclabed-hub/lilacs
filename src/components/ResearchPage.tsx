import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { RESEARCH_PROJECTS } from '../data/labData';

export const ResearchPage: React.FC = () => {
  const location = useLocation();
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  
  // Apple-style typography float transitions
  const [heroVisible, setHeroVisible] = useState(false);
  const [projectsVisible, setProjectsVisible] = useState(false);
  const projectsSectionRef = useRef<HTMLElement | null>(null);

  // Trigger hero floating typography transition immediately on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroVisible(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  // IntersectionObserver for Apple-style floating typography when scrolling to Current Projects
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setProjectsVisible(true);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );

    if (projectsSectionRef.current) {
      observer.observe(projectsSectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Handle direct landing from news links or URL hash
  useEffect(() => {
    if (location.hash) {
      const rawId = location.hash.replace('#', '');
      const el = document.getElementById(rawId);
      if (el) {
        setProjectsVisible(true);
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setHighlightedId(rawId);
          setTimeout(() => setHighlightedId(null), 3000);
        }, 120);
      }
    }
  }, [location.hash]);

  const scrollToProjects = () => {
    setProjectsVisible(true);
    const el = document.getElementById('sec-current-projects');
    if (el) {
      const navOffset = 80;
      const elementTop = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementTop - navOffset),
        behavior: 'smooth',
      });
    }
  };

  const developmentalProjects = RESEARCH_PROJECTS.filter(
    (p) => p.category === 'Developmental Processes'
  );
  const instructionalProjects = RESEARCH_PROJECTS.filter(
    (p) => p.category === 'Instructional Approaches'
  );

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      {/* Top Hero Section: Two Lines of Inquiry occupying one full viewport */}
      <section className="min-h-[calc(100svh-4.5rem)] sm:min-h-[calc(100svh-5rem)] flex flex-col justify-between py-6 sm:py-8 lg:py-10">
        <div className="max-w-[1140px] mx-auto px-8 sm:px-12 lg:px-16 xl:px-20 w-full my-auto space-y-6 sm:space-y-8">
          {/* Header Block with Apple-style floating text entrance */}
          <div>
            <p
              className={`text-[14px] sm:text-[15px] font-normal text-[#a47185] tracking-normal mb-1.5 transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '80ms' }}
            >
              Explore research projects
            </p>
            <h1
              className={`text-3xl sm:text-4xl lg:text-[46px] font-bold text-stone-900 tracking-tight leading-tight transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
              }`}
              style={{ transitionDelay: '160ms' }}
            >
              Two Lines of Inquiry
            </h1>
          </div>

          {/* Single-column lines of inquiry */}
          <div className="w-full">
            <div
              className={`transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
              }`}
              style={{ transitionDelay: '240ms' }}
            >
              <ol className="list-decimal pl-6 space-y-5 text-[18px] sm:text-[20px] text-stone-800 leading-relaxed font-normal">
                <li className="pl-1">
                  We investigate{' '}
                  <strong className="font-semibold text-[#9c5e76]">
                    developmental processes
                  </strong>{' '}
                  of reading comprehension and content knowledge.
                </li>
                <li className="pl-1">
                  We investigate{' '}
                  <strong className="font-semibold text-[#a8647e]">
                    instructional approaches
                  </strong>{' '}
                  to support reading comprehension and content knowledge,
                  building on the first line of research.
                </li>
              </ol>
            </div>
          </div>

          {/* Under-section scope description (Centered, single line on desktop) */}
          <div
            className={`w-full pt-1 text-center transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '380ms' }}
          >
            <p className="text-stone-700 text-sm sm:text-base lg:text-[17px] leading-relaxed mx-auto text-center md:whitespace-nowrap">
              We study both printed and online/digital texts. Our research often focuses on elementary years and multilingual students.
            </p>
          </div>
        </div>

        {/* Arrow Button down to Current Research Projects */}
        <div
          className={`w-full flex justify-center pt-3 pb-3 transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '460ms' }}
        >
          <button
            type="button"
            onClick={scrollToProjects}
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-stone-200/90 bg-white hover:border-[#9c5e76]/40 hover:bg-[#f6e9ee]/60 text-[#7a6d72] hover:text-[#9c5e76] transition-all cursor-pointer select-none group shadow-2xs"
            aria-label="Scroll down to Current Research Projects"
            title="Current Research Projects"
          >
            <ChevronDown className="w-5 h-5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </section>

      {/* Current Research Projects Section: matched to max-w-[1240px] px-6 sm:px-8 lg:px-10 */}
      <section
        ref={projectsSectionRef}
        id="sec-current-projects"
        className="pt-12 sm:pt-16 pb-24 border-t border-stone-200/90 scroll-mt-20 w-full"
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10 space-y-8 w-full">
          {/* Header with Apple float entrance */}
          <div className="w-full">
            <div
              className={`transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
              }`}
              style={{ transitionDelay: '80ms' }}
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 tracking-tight">
                Current Research Projects
              </h2>
            </div>
          </div>

          {/* 1-Column Layout for Current Research Projects with Apple-style floating typography */}
          <div className="flex flex-col gap-12 w-full pt-2">
            {/* Developmental Processes */}
            <div
                className={`w-full transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="pb-3 border-b-2 border-[#9c5e76]">
                  <h3 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
                    Developmental Processes (Line 1)
                  </h3>
                </div>

                <div className="divide-y divide-stone-200/80">
                  {developmentalProjects.map((project, idx) => {
                    const isTarget = highlightedId === project.id;
                    const itemDelay = Math.min(240 + idx * 70, 700);
                    return (
                      <article
                        key={project.id}
                        id={project.id}
                        className={`py-6 sm:py-7 scroll-mt-28 group transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
                        } ${
                          isTarget
                            ? 'bg-[#f6e9ee]/55 px-4 -mx-4 rounded-xl'
                            : 'hover:bg-stone-50/70 hover:px-3 hover:-mx-3 rounded-xl'
                        }`}
                        style={{ transitionDelay: `${itemDelay}ms` }}
                      >
                        <div className="flex items-baseline gap-3 mb-2">
                          <span className="text-sm sm:text-base font-bold text-[#9c5e76] shrink-0 font-mono transition-transform duration-300 group-hover:scale-105">
                            {project.number < 10 ? `0${project.number}` : project.number}
                          </span>
                          <h4 className="text-lg sm:text-xl font-bold text-stone-900 tracking-tight leading-snug group-hover:text-[#9c5e76] transition-colors duration-300">
                            {project.title}
                          </h4>
                        </div>

                        <p className="text-base sm:text-[17px] text-stone-700 leading-relaxed font-normal pl-7 sm:pl-8 max-w-[1080px]">
                          {project.fullDesc}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>

            {/* Instructional Approaches */}
            <div
              className={`w-full transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{
                transitionDelay: `${240 + developmentalProjects.length * 60}ms`,
              }}
            >
              <div className="pb-3 border-b-2 border-[#355e65]">
                <h3 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
                  Instructional Approaches (Line 2)
                </h3>
              </div>

              <div className="divide-y divide-stone-200/80">
                {instructionalProjects.map((project, idx) => {
                  const isTarget = highlightedId === project.id;
                  const baseDelay = 280 + developmentalProjects.length * 60;
                  const itemDelay = Math.min(baseDelay + idx * 70, 850);
                    return (
                      <article
                        key={project.id}
                        id={project.id}
                        className={`py-6 sm:py-7 scroll-mt-28 group transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
                        } ${
                          isTarget
                            ? 'bg-[#f6e9ee]/55 px-4 -mx-4 rounded-xl'
                            : 'hover:bg-stone-50/70 hover:px-3 hover:-mx-3 rounded-xl'
                        }`}
                        style={{ transitionDelay: `${itemDelay}ms` }}
                      >
                        <div className="flex items-baseline gap-3 mb-2">
                          <span className="text-sm sm:text-base font-bold text-[#355e65] shrink-0 font-mono transition-transform duration-300 group-hover:scale-105">
                            {project.number < 10 ? `0${project.number}` : project.number}
                          </span>
                          <h4 className="text-lg sm:text-xl font-bold text-stone-900 tracking-tight leading-snug group-hover:text-[#355e65] transition-colors duration-300">
                            {project.link ? (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline inline-flex items-center gap-1.5 text-stone-900 hover:text-[#355e65]"
                              >
                                <span>{project.title}</span>
                                <span className="text-sm text-[#355e65] font-normal" aria-hidden="true">↗</span>
                              </a>
                            ) : (
                              project.title
                            )}
                          </h4>
                        </div>

                        <p className="text-base sm:text-[17px] text-stone-700 leading-relaxed font-normal pl-7 sm:pl-8 max-w-[1080px]">
                          {project.id === 'inference-making' ? (
                            <>
                              Supporting inference-making is critical as many young students often have difficulties in activating and integrating content knowledge with text. We work with the{' '}
                              <a
                                href="https://inferencegalaxy.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#355e65] underline decoration-[#355e65]/50 underline-offset-3 hover:decoration-[#355e65] transition-colors inline-flex items-center gap-0.5"
                              >
                                <span>Inference Galaxy lab</span>
                                <span className="text-xs" aria-hidden="true">↗</span>
                              </a>{' '}
                              to design and test instructional technology in supporting young students’ inference-making and content knowledge development.
                            </>
                          ) : (
                            project.fullDesc
                          )}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
          </div>
        </div>
      </section>
    </div>
  );
};
