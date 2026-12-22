import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);

  // Gentle initial entrance for hero logo, subtitle, and intro statement together
  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroLoaded(true);
    }, 80);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string, topOffset = 80) => {
    const el = document.getElementById(id);
    if (el) {
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="home-page w-full text-[#1d1d1f] font-sans overflow-x-hidden">
      <style>{`
        .lilac-apple-gradient {
          background: linear-gradient(90deg, #886eb0 0%, #9a82be 25%, #b098c7 50%, #c5a0c3 75%, #d1adca 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
          letter-spacing: -0.065em;
        }

        @keyframes chevronCascade {
          0%, 100% {
            opacity: 0.2;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateY(4px);
          }
        }

        .chevron-wave-1 {
          animation: chevronCascade 1.6s ease-in-out infinite;
          animation-delay: 0s;
        }

        .chevron-wave-2 {
          animation: chevronCascade 1.6s ease-in-out infinite;
          animation-delay: 0.22s;
        }

        .chevron-wave-3 {
          animation: chevronCascade 1.6s ease-in-out infinite;
          animation-delay: 0.44s;
        }

        .ref-about-main {
          box-sizing: border-box;
        }

        .ref-about-main .about-document {
          width: 100%;
          max-width: none;
          margin: 0;
        }

        .ref-about-main .about-intro {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 14px clamp(22px, 3vw, 46px);
          width: 100%;
          min-height: calc(100svh - 120px);
          box-sizing: border-box;
          padding-block: clamp(28px, 5vh, 56px);
          padding-bottom: 48px;
          align-content: center;
          position: relative;
        }

        .ref-about-main .about-intro > .eyebrow,
        .ref-about-main .about-intro > h1,
        .ref-about-main .about-document > section {
          grid-column: 1 / -1;
          margin-block: 0;
        }

        .ref-about-main .about-intro > .eyebrow {
          font-size: 14.5px;
          color: #8e75ad;
          margin: 0 0 6px;
          font-weight: 400;
          letter-spacing: 0.01em;
          text-transform: none;
        }

        .ref-about-main .about-intro > h1 {
          font-size: clamp(34px, 3.6vw, 48px);
          margin: 0 0 8px;
          line-height: 1.08;
          font-weight: 700;
          letter-spacing: -0.04em;
          color: #1d1d1f;
        }

        .ref-about-main .about-intro > .pdf-list {
          font-size: clamp(17.3px, 1.4vw, 19.5px);
          line-height: 1.52;
          margin: 0;
          padding-left: 23px;
          list-style: disc outside;
        }

        .ref-about-main .about-intro > .pdf-list li {
          padding-left: 3px;
          margin: 18px 0;
          color: #2b2b30;
        }

        .ref-about-main .about-intro > .pdf-list li:first-child {
          margin-top: 0;
        }

        .ref-about-main .about-intro > .pdf-list li:last-child {
          margin-bottom: 0;
        }

        .ref-about-main .about-intro > .pdf-list li::marker {
          color: #a6a6ad;
        }

        .ref-about-main .about-intro > .pdf-list strong {
          font-weight: 700;
          color: #1d1d1f;
        }

        .ref-about-main .principles {
          box-sizing: border-box;
          scroll-margin-top: 100px;
          padding: clamp(32px, 6vh, 64px) 0 96px;
          margin-inline: 0;
          max-width: none;
          width: 100%;
        }

        @media (max-width: 650px) {
          .ref-about-main .about-intro {
            grid-template-columns: minmax(0, 1fr);
            gap: 6px;
            padding-block: 32px 64px;
          }
        }
      `}</style>

      {/* Section 1: Hero (Logo, acronym subtitle, and lab explanation all visible immediately on load) */}
      <section className="min-h-[calc(100svh-124px)] sm:min-h-[calc(100svh-120px)] bg-white selection:bg-[#f3eaff] selection:text-[#532b8e] w-full flex flex-col justify-center items-center px-5 sm:px-8 relative">
        <div
          className={`relative z-10 w-[min(92%,1140px)] mx-auto flex flex-col items-center justify-center text-center my-auto py-8 pb-16 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            heroLoaded
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-5 scale-[0.98]'
          }`}
          style={{ transformOrigin: 'center center' }}
        >
          <h1
            id="lab-title"
            className="wordmark text-[clamp(68px,11.8vw,146px)] font-black leading-[1.0] inline-flex items-baseline justify-center select-none m-0 cursor-default"
            aria-label="LILACS Lab"
          >
            <span className="lilac-apple-gradient">LILACS</span>
            <small className="text-[0.28em] font-bold text-[#1d1d1f] ml-2.5 sm:ml-3 tracking-[-0.02em] leading-none uppercase">
              lab
            </small>
          </h1>

          {/* Acronym subtitle */}
          <p className="text-[clamp(19px,2.1vw,26px)] text-[#33313b] font-medium tracking-tight leading-snug text-center mt-2 sm:mt-2.5 m-0">
            <span className="font-bold text-[#886eb0]">LI</span>teracy,{' '}
            <span className="font-bold text-[#9a82be]">LA</span>nguage, and{' '}
            <span className="font-bold text-[#b098c7]">C</span>ontent Learning in Education{' '}
            <span className="font-bold text-[#c5a0c3]">S</span>ciences.
          </p>

          {/* Explanation statement visible immediately on first load */}
          <div className="w-full max-w-[840px] mx-auto mt-5 sm:mt-6 px-4 flex flex-col items-center justify-center text-center">
            <p className="text-[16px] sm:text-[18px] lg:text-[19px] font-normal text-[#45424c] leading-[1.55] sm:leading-[1.6] text-center m-0 text-balance">
              At the LILACS lab (Literacy, Language, and Content learning in Education Sciences), directed by Dr. HyeJin Hwang at the University of Minnesota, we are driven to understand the intricate pathways through which young students build comprehension and knowledge. We seek to identify evidence-based strategies that better support student learning across all content areas.
            </p>
          </div>
        </div>

        {/* Downward Cascading Chevrons Prompt */}
        <button
          type="button"
          onClick={() => scrollToSection('about-lab', 80)}
          aria-label="Scroll down to learn more about the lab"
          className={`absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer text-[#886eb0] transition-all duration-700 ease-out ${
            heroLoaded
              ? 'opacity-100 translate-y-0 hover:scale-105'
              : 'opacity-0 translate-y-2'
          }`}
        >
          <div className="flex flex-col items-center -space-y-1">
            <svg
              className="w-5 h-3 chevron-wave-1"
              viewBox="0 0 24 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 2L12 10L20 2" />
            </svg>
            <svg
              className="w-5 h-3 chevron-wave-2"
              viewBox="0 0 24 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 2L12 10L20 2" />
            </svg>
            <svg
              className="w-5 h-3 chevron-wave-3"
              viewBox="0 0 24 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 2L12 10L20 2" />
            </svg>
          </div>
        </button>
      </section>

      {/* Section 2: Learn more about the lab content */}
      <div id="about-lab" className="w-full bg-[#faf9f6] border-t border-stone-200/70 scroll-mt-20">
        <div className="ref-about-main w-[min(92%,1240px)] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="pdf-document about-document">
            {/* About Intro (What We Do) */}
            <div className="about-intro">
              <p className="eyebrow text-[14px] sm:text-[15px] font-normal text-[#8e75ad] tracking-normal mb-1.5">
                Learn more about the lab
              </p>
              <h1>What We Do:</h1>

              <ul className="pdf-list">
                <li>
                  The Literacy, Language, and Content Learning in Education Sciences
                  (LILACS) Lab investigates{' '}
                  <strong>
                    how K–12 students learn through engagement with various types of
                    texts
                  </strong>
                  —across genres and modalities—and leverages these research
                  findings to{' '}
                  <strong>
                    design and evaluate effective instructional strategies and
                    educational technologies.
                  </strong>
                </li>
                <li>
                  Our current research particularly focuses on multilingual elementary
                  students’ language and reading comprehension as well as their
                  science and social studies knowledge development.
                </li>
                <li>
                  We collaborate closely with teachers and students in schools and are
                  dedicated to bridging the gap between research and educational
                  practice and policy.
                </li>
              </ul>

              <div className="flex justify-center pt-10 sm:pt-12">
                <button
                  type="button"
                  onClick={() => scrollToSection('guiding-principles', 100)}
                  className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-stone-200/90 bg-white hover:border-[#7542b3]/40 hover:bg-[#f1e7fa]/40 text-[#736e79] hover:text-[#7542b3] transition-all cursor-pointer select-none group shadow-2xs"
                  aria-label="Scroll down to Guiding Principles"
                  title="Guiding Principles"
                >
                  <ChevronDown className="w-5 h-5 transition-transform group-hover:translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Guiding Principles for Our Work */}
            <section id="guiding-principles" className="principles w-full min-h-[calc(100svh-120px)] flex flex-col justify-center">
              <div className="border-b border-stone-200 pb-3 mb-8">
                <h1 className="text-[clamp(34px,3.6vw,48px)] leading-[1.08] font-bold tracking-[-0.04em] text-[#1d1d1f]">
                  Guiding Principles for Our Work:
                </h1>
              </div>

              <div className="space-y-6 sm:space-y-8 w-full">
                {/* Item 01 */}
                <div className="border-b border-stone-200/70 pb-6 sm:pb-7 flex flex-col sm:flex-row sm:items-baseline gap-2.5 sm:gap-6">
                  <span className="font-mono text-sm sm:text-base font-bold text-[#9174bc] shrink-0">
                    01
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <h2 className="text-lg sm:text-[19px] font-bold text-stone-900 leading-snug">
                      We view reading comprehension as both processes and outcomes.
                    </h2>
                    <p className="text-base sm:text-[17px] text-stone-700 leading-relaxed font-normal">
                      We investigate not only the final outcome of what students comprehend, but also the active, cognitive strategies they employ while engaging with various texts.
                    </p>
                  </div>
                </div>

                {/* Item 02 */}
                <div className="border-b border-stone-200/70 pb-6 sm:pb-7 flex flex-col sm:flex-row sm:items-baseline gap-2.5 sm:gap-6">
                  <span className="font-mono text-sm sm:text-base font-bold text-[#9174bc] shrink-0">
                    02
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <h2 className="text-lg sm:text-[19px] font-bold text-stone-900 leading-snug">
                      We believe reading is a fundamental vehicle for learning and growth.
                    </h2>
                    <p className="text-base sm:text-[17px] text-stone-700 leading-relaxed font-normal">
                      For example, by interacting with text, students can learn about the natural and social worlds and build epistemological virtues (e.g., intellectual humility).
                    </p>
                  </div>
                </div>

                {/* Item 03 */}
                <div className="border-b border-stone-200/70 pb-6 sm:pb-7 flex flex-col sm:flex-row sm:items-baseline gap-2.5 sm:gap-6">
                  <span className="font-mono text-sm sm:text-base font-bold text-[#9174bc] shrink-0">
                    03
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <h2 className="text-lg sm:text-[19px] font-bold text-stone-900 leading-snug">
                      We hold an asset-oriented view of multilingualism.
                    </h2>
                    <p className="text-base sm:text-[17px] text-stone-700 leading-relaxed font-normal">
                      We view students’ home languages and cultural backgrounds as powerful resources that enhance learning.
                    </p>
                  </div>
                </div>

                {/* Item 04 */}
                <div className="pb-6 sm:pb-7 flex flex-col sm:flex-row sm:items-baseline gap-2.5 sm:gap-6">
                  <span className="font-mono text-sm sm:text-base font-bold text-[#9174bc] shrink-0">
                    04
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <h2 className="text-lg sm:text-[19px] font-bold text-stone-900 leading-snug">
                      We are committed to interdisciplinary research.
                    </h2>
                    <p className="text-base sm:text-[17px] text-stone-700 leading-relaxed font-normal">
                      Housed in educational psychology and special education, we actively bridge insights from various disciplines such as cognitive psychology and learning sciences.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
