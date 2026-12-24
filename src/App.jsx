import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const JOURNEY_PHASES = [
  {
    id: 'phase1',
    num: '01',
    step: 'PHASE 01',
    period: '2004 – 2012',
    title: 'Engineering Foundation',
    tags: ['PLC', 'SCADA', 'HMI Systems'],
    summary: 'Built deep hands-on expertise in industrial electronics & control systems.',
    items: [
      {
        year: '2004',
        title: 'B.E. Electronics',
        desc: 'Graduated from K. K. Wagh College of Engineering, Nashik, building strong roots in industrial electronics.'
      },
      {
        year: '9 Years',
        title: 'Automation Engineer, Fox Controls',
        desc: 'Hands-on mastery in PLC programming, SCADA architecture, HMI systems & control panel commissioning.'
      }
    ]
  },
  {
    id: 'phase2',
    num: '02',
    step: 'PHASE 02',
    period: '2010 – 2016',
    title: 'Innovation & Venture',
    tags: ['Proprietary Tech', 'Entrepreneurship'],
    summary: 'Transitioned into entrepreneurship with indigenous automation solutions.',
    items: [
      {
        year: '2010',
        title: '‘Geine’ Airport Automation',
        desc: 'Developed a proprietary IT automation tool for Airport Baggage Handling Systems.'
      },
      {
        year: '2012',
        title: 'Founded Aarya Technologies',
        desc: 'Launched enterprise consultancy, embedded systems & turnkey factory automation in Nashik.'
      },
      {
        year: '2016',
        title: 'Public Hygiene Engineering',
        desc: 'Pioneered indigenous automated hygiene systems for schools, civic & public facilities.'
      }
    ]
  },
  {
    id: 'phase3',
    num: '03',
    step: 'PHASE 03',
    period: '2019 – Present',
    title: 'Corporate Scale & Impact',
    tags: ['40+ Workforce', '17+ States', 'ISO / CE / MPCB'],
    summary: 'Leading pan-India public infrastructure & certified manufacturing operations.',
    items: [
      {
        year: '3 July 2019',
        title: 'Aarya Innovtech Pvt. Ltd.',
        desc: 'Formally incorporated, scaling to tier-1 GeM procurement and multi-state government tenders.'
      },
      {
        year: 'Today',
        title: 'Innovation with Purpose',
        desc: 'Directing a 40+ engineering workforce across 17+ Indian states under ISO, CE & MPCB standards.'
      }
    ]
  }
];

const AWARD_CEREMONY_PHOTOS = [
  {
    id: 'sakal',
    src: '/images/awards/nashik-next-sakal-award.jpeg',
    objectPos: 'center 24%',
    title: 'Sakal Media Group & Nashik Next Recognition',
    shortTitle: 'Sakal Media Award',
    desc: 'Award presentation honoring Mrs. Sujata Prashant Bachhav alongside prominent dignitaries, officials & industry leaders.'
  },
  {
    id: 'trophy',
    src: '/images/awards/naari-shakti-trophy.jpeg',
    objectPos: 'center 42%',
    title: 'Naari Shakti Trophy Showcase',
    shortTitle: 'Golden Trophies',
    desc: 'State Level Nari Shakti Samman Puraskar golden trophies showcase at Shankaracharya Dr. Kurtakoti Sabhagruh ceremony, Nashik.'
  },
  {
    id: 'presentation',
    src: '/images/awards/naari-shakti-presentation.jpeg',
    objectPos: 'center 30%',
    title: 'State Level Nari Shakti Samman 2026',
    shortTitle: 'Stage Felicitation',
    desc: 'Felicitation ceremony on stage at Shankaracharya Dr. Kurtakoti Sabhagruh, Nashik — Conferred by Brain Train Education Foundation.'
  },
  {
    id: 'udyog-bharati',
    src: '/images/awards/udyog-bharati-recognition-group.jpg',
    objectPos: 'center 52%',
    title: 'Laghu Udyog Bharati Recognition, Nashik',
    shortTitle: 'Laghu Udyog Bharati',
    desc: 'Mrs. Sujata Prashant Bachhav honored with the Laghu Udyog Bharati recognition trophy alongside team members in Nashik.'
  }
];

const GALLERY_PHOTOS = [
  {
    id: 'stage-speech',
    src: '/images/gallery/stage-speech.jpg',
    category: 'Education Recognition',
    title: 'Stage Speech',
    desc: 'Address by Mrs. Sujata Prashant Bachhav as Chief Guest at the Prize Distribution Ceremony, Nashikroad.',
    objectPos: 'center 25%'
  },
  {
    id: 'bouquet-presentation',
    src: '/images/gallery/bouquet-presentation.jpg',
    category: 'Education Recognition',
    title: 'Bouquet Presentation on Stage',
    desc: 'Felicitation honoring Mrs. Sujata Prashant Bachhav on stage during the Annual Prize Distribution Ceremony.',
    objectPos: 'center 10%'
  },
  {
    id: 'ganesh-prayer',
    src: '/images/gallery/ganesh-prayer.jpg',
    category: 'Education Recognition',
    title: 'Ganesh Prayer',
    desc: 'Offering traditional Ganesh prayers prior to commencing the ceremonial program in Nashik.',
    objectPos: 'center 20%'
  },
  {
    id: 'team-kit-handover',
    src: '/images/gallery/team-kit-handover.jpg',
    category: 'Sports and Community',
    title: 'Team Kit Handover',
    desc: 'Mrs. Sujata Prashant Bachhav presenting the team kit during the Sakal Premier League (SPL) event in Nashik.',
    objectPos: 'center 56%'
  },
  {
    id: 'aarya-cricket-team',
    src: '/images/gallery/aarya-cricket-team.jpg',
    category: 'Sports and Community',
    title: 'Aarya Innovtech Cricket Team',
    desc: 'Group moment with the Aarya Innovtech cricket team at the Sakal Premier League (SPL), Nashik.',
    objectPos: 'center 48%'
  },
  {
    id: 'spl-team-night',
    src: '/images/gallery/spl-team-night.jpg',
    category: 'Sports and Community',
    title: 'SPL Team Group Photo',
    desc: 'Mrs. Sujata Prashant Bachhav with the Sakal Premier League (SPL) cricket team on stage, Nashik.',
    objectPos: 'center 32%'
  },
  {
    id: 'spl-stage-wide',
    src: '/images/gallery/spl-stage-wide.jpg',
    category: 'Sports and Community',
    title: 'SPL Stage Celebration',
    desc: 'Team celebration and stage moment at the Sakal Premier League (SPL) tournament, Nashik.',
    objectPos: 'center 40%'
  },
  {
    id: 'spl-trophy-stage',
    src: '/images/gallery/spl-trophy-stage.jpg',
    category: 'Sports and Community',
    title: 'SPL Trophy Showcase',
    desc: 'Mrs. Sujata Prashant Bachhav with the winner trophy at the Sakal Premier League (SPL) event, Nashik.',
    objectPos: 'center 28%'
  },
  {
    id: 'spl-memento-felicitation',
    src: '/images/gallery/spl-memento-felicitation.jpg',
    category: 'Sports and Community',
    title: 'Sakal SPL Felicitation',
    desc: 'Memento felicitation presented by Sakal Media Group & Nashik District Cricket Association.',
    objectPos: 'center 28%'
  },
  {
    id: 'spl-ground-team',
    src: '/images/gallery/spl-ground-team.jpg',
    category: 'Sports and Community',
    title: 'SPL Ground Team Moment',
    desc: 'Team moment on the field with the Sakal Premier League (SPL) flag, Nashik.',
    objectPos: 'center 35%'
  }
];

const AWARDS_LIST = [
  {
    id: 1,
    title: 'State Level Nari Shakti Samman',
    year: '2026',
    citation: 'Highest state-level appreciation for transformative women industrial leadership & public utilities.'
  },
  {
    id: 2,
    title: 'Navadurga Sanman',
    year: '2025',
    citation: 'Honoring inspiring women leadership, dedication to societal upliftment & industrial achievements.'
  },
  {
    id: 3,
    title: 'Power Couples Recognition',
    year: 'Sakal Media',
    citation: 'Felicitation honoring co-leadership, long-term vision & manufacturing enterprise excellence.'
  },
  {
    id: 4,
    title: 'Biz Woman Citation',
    year: 'State TV',
    citation: 'Television broadcast citation honoring dynamic women leaders in manufacturing & employment.'
  },
  {
    id: 5,
    title: 'Udyog Janani Kamal Puraskar',
    year: 'Industrial',
    citation: 'Exemplary women industrial leadership, indigenous manufacturing excellence & business acumen.'
  },
  {
    id: 6,
    title: 'Grassroot Innovators Accolade',
    year: 'Engineering',
    citation: 'Ground-level engineering & indigenous automated public utility solutions.'
  },
  {
    id: 7,
    title: 'Ranaragini Puraskar',
    year: 'Leadership',
    citation: 'Courage, fortitude & unwavering perseverance in heavy manufacturing engineering operations.'
  },
  {
    id: 8,
    title: 'Samaj Bhushan Puraskar',
    year: 'Social',
    citation: 'Dedicated community service, female hygiene awareness, women empowerment & societal impact.'
  }
];

const SECTION_ORDER = ['home', 'about', 'journey', 'awards', 'gallery', 'contact'];

// Tastora-style slide-swap hover text for nav links & buttons
function SlideSwapText({ children }) {
  return (
    <span className="txt-swap-box">
      <span className="txt-swap-primary">{children}</span>
      <span className="txt-swap-clone" aria-hidden="true">{children}</span>
    </span>
  );
}

// Executive per-letter masked baseline reveal (one-shot on scroll or hero load)
function LetterRevealText({ text, hero = false, startIndex = 0, stepMs = 20 }) {
  const words = text.split(' ');
  let runningIdx = startIndex;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={`txt-char-seq ${hero ? 'txt-char-hero' : ''}`}>
        {words.map((word, wIdx) => {
          const chars = Array.from(word);
          return (
            <React.Fragment key={`${word}-${wIdx}`}>
              <span className="txt-char-word">
                {chars.map((ch, cIdx) => {
                  const idx = runningIdx++;
                  return (
                    <span key={`${ch}-${cIdx}`} className="txt-char-mask">
                      <span
                        className="txt-char-inner"
                        style={{ '--c-idx': idx, '--c-step': `${stepMs}ms` }}
                      >
                        {ch}
                      </span>
                    </span>
                  );
                })}
              </span>
              {wIdx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </span>
    </>
  );
}

// One-shot GPU-smooth statistic number counter
function CountUpNumber({ end, start = 0, prefix = '', suffix = '', duration = 1150 }) {
  const spanRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const [displayVal, setDisplayVal] = useState(end);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return undefined;

    if (
      typeof window === 'undefined' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return undefined;
    }

    let rafId = null;
    const runCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const t0 = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (end - start) * eased);
        setDisplayVal(current);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      setDisplayVal(start);
      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCount();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [end, start, duration]);

  return (
    <span ref={spanRef} className="stat-count-num">
      {prefix}
      {displayVal}
      {suffix}
    </span>
  );
}

// Tastora-style word-by-word masked baseline reveal
function WordRevealText({ text }) {
  const words = text.split(' ');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="txt-word-seq">
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="txt-word-mask">
              <span className="txt-word-inner" style={{ '--w-idx': idx }}>
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </span>
    </>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [inquiryType, setInquiryType] = useState('Executive Consultation / Business Partnership');
  const [clientName, setClientName] = useState('');
  const [clientOrg, setClientOrg] = useState('');
  const [clientMsg, setClientMsg] = useState('');
  const [selectedAwardIndex, setSelectedAwardIndex] = useState(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(null);
  const [isAboutPhotoOpen, setIsAboutPhotoOpen] = useState(false);
  const [featuredGalleryIndex, setFeaturedGalleryIndex] = useState(0);
  const [isSpotlightPaused, setIsSpotlightPaused] = useState(false);
  const [isGalleryInView, setIsGalleryInView] = useState(false);
  const [spotlightCycleKey, setSpotlightCycleKey] = useState(0);
  const gallerySectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const touchStartXRef = useRef(null);
  const touchMovedRef = useRef(false);
  const awardTouchStartXRef = useRef(null);
  const scrollAnimRef = useRef(null);
  const programmaticTargetSectionRef = useRef(null);

  const activeGalleryPhoto = GALLERY_PHOTOS[featuredGalleryIndex];
  const isGalleryAutoPaused =
    !isGalleryInView || isSpotlightPaused || selectedGalleryIndex !== null;

  const selectedAwardPhoto =
    selectedAwardIndex !== null ? AWARD_CEREMONY_PHOTOS[selectedAwardIndex] : null;
  const selectedGalleryPhoto =
    selectedGalleryIndex !== null ? GALLERY_PHOTOS[selectedGalleryIndex] : null;

  const openAwardPhoto = (idx) => {
    setSelectedAwardIndex(idx);
  };

  const stepAwardPhoto = (delta) => {
    if (selectedAwardIndex === null) return;
    setSelectedAwardIndex(
      (prev) => (prev + delta + AWARD_CEREMONY_PHOTOS.length) % AWARD_CEREMONY_PHOTOS.length
    );
  };

  const handleAwardTouchStart = (e) => {
    awardTouchStartXRef.current = e.touches[0].clientX;
  };

  const handleAwardTouchEnd = (e) => {
    if (awardTouchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - awardTouchStartXRef.current;
    awardTouchStartXRef.current = null;
    if (Math.abs(dx) > 36) {
      stepAwardPhoto(dx < 0 ? 1 : -1);
    }
  };

  const selectFeaturedPhoto = (idx) => {
    setFeaturedGalleryIndex(idx);
    setSpotlightCycleKey((k) => k + 1);
  };

  const stepFeaturedPhoto = (delta) => {
    setFeaturedGalleryIndex((prev) => (prev + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
    setSpotlightCycleKey((k) => k + 1);
  };

  const openGalleryPhoto = (idx) => {
    setFeaturedGalleryIndex(idx);
    setSelectedGalleryIndex(idx);
    setSpotlightCycleKey((k) => k + 1);
  };

  const stepGalleryPhoto = (delta) => {
    if (selectedGalleryIndex === null) return;
    const next = (selectedGalleryIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    setSelectedGalleryIndex(next);
    setFeaturedGalleryIndex(next);
    setSpotlightCycleKey((k) => k + 1);
  };

  const handleGalleryTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchMovedRef.current = false;
  };

  const handleGalleryTouchMove = (e) => {
    if (touchStartXRef.current === null) return;
    if (Math.abs(e.touches[0].clientX - touchStartXRef.current) > 12) {
      touchMovedRef.current = true;
    }
  };

  const handleGalleryTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 36) {
      touchMovedRef.current = true;
      stepFeaturedPhoto(dx < 0 ? 1 : -1);
    }
  };

  const handleGalleryKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepFeaturedPhoto(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepFeaturedPhoto(1);
    }
  };

  // Preload & decode all Gallery photos (visible center/neighbors first) so slider renders instantly
  useEffect(() => {
    const preloadOrder = [0, 1, 9, 2, 8, 3, 7, 4, 6, 5];
    const imgs = [];
    preloadOrder.forEach((idx) => {
      const photo = GALLERY_PHOTOS[idx];
      if (!photo) return;
      const img = new Image();
      img.decoding = 'sync';
      img.src = photo.src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
      imgs.push(img);
    });
    return () => {
      imgs.length = 0;
    };
  }, []);

  // Observe when Gallery enters viewport so auto-advance runs only while visible
  useEffect(() => {
    const el = gallerySectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsGalleryInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsGalleryInView(entry.isIntersecting),
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance 3D Card Slider every 4.2s (pauses on hover, lightbox open, offscreen, or reduced motion)
  useEffect(() => {
    if (isGalleryAutoPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setFeaturedGalleryIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
      setSpotlightCycleKey((k) => k + 1);
    }, 4200);

    return () => window.clearTimeout(timer);
  }, [isGalleryAutoPaused, spotlightCycleKey]);

  // Lock body scroll and listen for keyboard navigation when photo lightbox is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedAwardIndex !== null) setSelectedAwardIndex(null);
        if (selectedGalleryIndex !== null) setSelectedGalleryIndex(null);
        if (isAboutPhotoOpen) setIsAboutPhotoOpen(false);
      } else if (selectedAwardIndex !== null) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setSelectedAwardIndex(
            (prev) => (prev + 1) % AWARD_CEREMONY_PHOTOS.length
          );
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setSelectedAwardIndex(
            (prev) => (prev - 1 + AWARD_CEREMONY_PHOTOS.length) % AWARD_CEREMONY_PHOTOS.length
          );
        }
      } else if (selectedGalleryIndex !== null) {
        if (e.key === 'ArrowRight') {
          const next = (selectedGalleryIndex + 1) % GALLERY_PHOTOS.length;
          setSelectedGalleryIndex(next);
          setFeaturedGalleryIndex(next);
          setSpotlightCycleKey((k) => k + 1);
        } else if (e.key === 'ArrowLeft') {
          const next = (selectedGalleryIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
          setSelectedGalleryIndex(next);
          setFeaturedGalleryIndex(next);
          setSpotlightCycleKey((k) => k + 1);
        }
      }
    };

    if (selectedAwardIndex !== null || selectedGalleryIndex !== null || isAboutPhotoOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedAwardIndex, selectedGalleryIndex, isAboutPhotoOpen]);

  // Journey Animation trigger on section change
  useEffect(() => {
    const animElements = document.querySelectorAll('.journey-anim');
    animElements.forEach((el) => el.classList.add('in-view'));
  }, [activeSection]);

  // Sync active section with URL hash on load and hash change
  useEffect(() => {
    const validSections = ['home', 'about', 'journey', 'awards', 'gallery', 'contact'];
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (validSections.includes(hash)) {
        setActiveSection(hash);
        if (hash === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(hash);
          if (el) {
            const header = document.querySelector('.site-header');
            const headerHeight = header ? header.offsetHeight : 72;
            const rect = el.getBoundingClientRect();
            const targetY = rect.top + window.pageYOffset - headerHeight;
            window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
          }
        }
      }
    };

    if (window.location.hash) {
      setTimeout(syncFromHash, 150);
    }
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Active Navigation link scroll spy
  useEffect(() => {
    const navSections = [
      { id: 'home', el: null },
      { id: 'about', el: null },
      { id: 'journey', el: null },
      { id: 'awards', el: null },
      { id: 'gallery', el: null },
      { id: 'contact', el: null },
    ];

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      if (progressBarRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (programmaticTargetSectionRef.current) {
        return;
      }

      // Check if user has reached the bottom of the page
      if ((window.innerHeight + y) >= (document.documentElement.scrollHeight - 12)) {
        setActiveSection('contact');
        return;
      }

      const header = document.querySelector('.site-header');
      const headerHeight = header ? header.offsetHeight : 72;
      const scrollPosition = window.scrollY + headerHeight + 90;
      for (let i = navSections.length - 1; i >= 0; i--) {
        const item = navSections[i];
        const el = item.el || document.getElementById(item.id);
        if (el) {
          item.el = el;
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.pageYOffset;
          if (scrollPosition >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Reveal Micro-Animations Observer
  useEffect(() => {
    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '0px 0px -24px 0px',
      threshold: 0.04,
    });

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Subtle GPU-Accelerated Parallax Effect on Home Hero Photo while scrolling down
  useEffect(() => {
    const heroBg = document.querySelector('.hero-all-screen-bg');
    if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let rafId = null;
    const updateParallax = () => {
      if (window.innerWidth >= 992 && window.scrollY <= window.innerHeight) {
        const offset = Math.round(window.scrollY * 0.16);
        heroBg.style.setProperty('--hero-parallax-y', `${offset}px`);
      } else {
        heroBg.style.setProperty('--hero-parallax-y', '0px');
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const nameClean = clientName.trim();
    const msgClean = clientMsg.trim();
    if (!nameClean || !msgClean) {
      setFormSubmitted(false);
      setFormError('Please enter your name and a brief message before sending.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
    const textMsg = `Hello Mrs. Sujata Bachhav, my name is ${nameClean} (${clientOrg.trim() || 'Individual'}). Regarding ${inquiryType}: ${msgClean}`;
    const whatsappUrl = `https://wa.me/919923810197?text=${encodeURIComponent(textMsg)}`;
    window.open(whatsappUrl, '_blank');
  };

  const smoothScrollToY = (targetY, targetSectionId = null) => {
    if (scrollAnimRef.current) {
      scrollAnimRef.current.cancel();
      scrollAnimRef.current = null;
    }

    if (
      typeof window === 'undefined' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      programmaticTargetSectionRef.current = null;
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.pageYOffset;
    const distance = targetY - startY;
    if (Math.abs(distance) < 4) {
      programmaticTargetSectionRef.current = null;
      window.scrollTo(0, targetY);
      return;
    }

    programmaticTargetSectionRef.current = targetSectionId;
    const duration = 620;
    const startTime = performance.now();
    let cancelled = false;
    let rafId = null;

    const cleanup = () => {
      window.removeEventListener('wheel', cancelOnInput);
      window.removeEventListener('touchstart', cancelOnInput);
    };

    const cancelOnInput = () => {
      cancelled = true;
      programmaticTargetSectionRef.current = null;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      scrollAnimRef.current = null;
      cleanup();
    };

    scrollAnimRef.current = { cancel: cancelOnInput };
    window.addEventListener('wheel', cancelOnInput, { passive: true, once: true });
    window.addEventListener('touchstart', cancelOnInput, { passive: true, once: true });

    const step = (now) => {
      if (cancelled) return;
      const t = Math.min((now - startTime) / duration, 1);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo(0, startY + distance * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetY);
        scrollAnimRef.current = null;
        cleanup();
        window.setTimeout(() => {
          programmaticTargetSectionRef.current = null;
        }, 60);
      }
    };

    rafId = window.requestAnimationFrame(step);
  };

  const handleNavClick = (sectionId, e) => {
    if (e && e.preventDefault) e.preventDefault();
    setActiveSection(sectionId);
    setMobileMenuOpen(false);

    if (sectionId === 'home') {
      smoothScrollToY(0, 'home');
      if (window.history.pushState) window.history.pushState(null, '', '#home');
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      const header = document.querySelector('.site-header');
      const headerHeight = header ? header.offsetHeight : 72;
      const rect = el.getBoundingClientRect();
      const targetY = rect.top + window.pageYOffset - headerHeight;

      smoothScrollToY(Math.max(0, targetY), sectionId);

      if (window.history.pushState) {
        window.history.pushState(null, '', `#${sectionId}`);
      }
    }
  };

  const rawSectionIdx = SECTION_ORDER.indexOf(activeSection);
  const activeSectionIdx = rawSectionIdx === -1 ? 0 : rawSectionIdx;
  const canGoPrevSection = activeSectionIdx > 0;
  const canGoNextSection = activeSectionIdx < SECTION_ORDER.length - 1;

  const handleStepSection = (direction) => {
    const nextIdx = activeSectionIdx + direction;
    if (nextIdx >= 0 && nextIdx < SECTION_ORDER.length) {
      handleNavClick(SECTION_ORDER[nextIdx]);
    }
  };

  return (
    <div className="app-wrapper">
      {/* --------------------------------------------------------------------------
          1. NAVBAR / HEADER (Clean, Single Line, Dark #031c17)
          -------------------------------------------------------------------------- */}
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <span ref={progressBarRef} className="header-scroll-progress" aria-hidden="true"></span>
        <div className="container">
          <div className="navbar-inner">
            <a href="#home" className="navbar-brand-clean" onClick={(e) => handleNavClick('home', e)}>
              <span className="brand-monogram" aria-hidden="true">SB</span>
              <span className="brand-lockup-text">
                <span className="brand-name-text">
                  MRS. SUJATA PRASHANT BACHHAV
                </span>
                <span className="brand-subtitle-text">
                  DIRECTOR • AARYA INNOVTECH PVT. LTD.
                </span>
              </span>
            </a>

            <nav>
              <ul className={`nav-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                <li>
                  <a href="#home" className={`nav-link-btn ${activeSection === 'home' ? 'active' : ''}`} onClick={(e) => handleNavClick('home', e)}>
                    <SlideSwapText>Home</SlideSwapText>
                  </a>
                </li>
                <li>
                  <a href="#about" className={`nav-link-btn ${activeSection === 'about' ? 'active' : ''}`} onClick={(e) => handleNavClick('about', e)}>
                    <SlideSwapText>About</SlideSwapText>
                  </a>
                </li>
                <li>
                  <a href="#journey" className={`nav-link-btn ${activeSection === 'journey' ? 'active' : ''}`} onClick={(e) => handleNavClick('journey', e)}>
                    <SlideSwapText>Journey</SlideSwapText>
                  </a>
                </li>
                <li>
                  <a href="#awards" className={`nav-link-btn ${activeSection === 'awards' ? 'active' : ''}`} onClick={(e) => handleNavClick('awards', e)}>
                    <SlideSwapText>Awards</SlideSwapText>
                  </a>
                </li>
                <li>
                  <a href="#gallery" className={`nav-link-btn ${activeSection === 'gallery' ? 'active' : ''}`} onClick={(e) => handleNavClick('gallery', e)}>
                    <SlideSwapText>Gallery</SlideSwapText>
                  </a>
                </li>
                <li>
                  <a href="#contact" className={`nav-link-btn ${activeSection === 'contact' ? 'active' : ''}`} onClick={(e) => handleNavClick('contact', e)}>
                    <SlideSwapText>Contact</SlideSwapText>
                  </a>
                </li>

                {/* Mobile Drawer Quick Contacts */}
                <li className="mobile-only-contacts">
                  <div className="mobile-contacts-row">
                    <a href="tel:+919923810197" className="mobile-quick-call">
                      📞 +91 9923810197
                    </a>
                    <a href="mailto:Director@aaryainnovtech.com" className="mobile-quick-email">
                      ✉️ Director@aaryainnovtech.com
                    </a>
                  </div>
                </li>
              </ul>
            </nav>

            <div className="nav-contact-group">
              <a href="#contact" className="btn-header-connect" onClick={(e) => handleNavClick('contact', e)}>
                <SlideSwapText>Let's Connect</SlideSwapText>
                <span className="btn-arrow">→</span>
              </a>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* --------------------------------------------------------------------------
          2. HERO SECTION (Full Home Page Screen Photo Background)
          -------------------------------------------------------------------------- */}
      <section id="home" className="hero-fullscreen-section">
        {/* Full-Screen Edge-to-Edge Photo Background across the entire home screen */}
        <div className="hero-all-screen-bg">
          {/* Ambient blurred backdrop spreading across the entire screen */}
          <div className="hero-bg-ambient-fill"></div>

          {/* Full-screen wide photo on desktop, portrait on mobile */}
          <div className="hero-bg-photo-anchor">
            <picture className="hero-all-screen-picture">
              <source media="(max-width: 991px)" srcSet="/sujata-bachhav-home.jpg" />
              <img
                src="/sujata-bachhav-home-wide.jpg"
                alt="Mrs. Sujata Prashant Bachhav, Director - Aarya Innovtech Pvt. Ltd."
                className="hero-all-screen-img"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className="hero-bg-photo-edge-blend"></div>
          </div>

          {/* Master multi-layered gradient for text readability on the left */}
          <div className="hero-all-screen-gradient"></div>
        </div>

        {/* Hero Foreground Content Container */}
        <div className="container hero-fullscreen-container">
          <div className="hero-fullscreen-content">
            {/* Grand Header: Full Name */}
            <h1 className="hero-kb-title hero-seq-heading">
              <span className="hero-kb-name">
                <span className="hero-title-prefix">
                  <LetterRevealText text="Mrs." hero startIndex={0} stepMs={22} />
                </span>{' '}
                <span className="hero-title-name">
                  <LetterRevealText text="Sujata Prashant Bachhav" hero startIndex={5} stepMs={22} />
                </span>
              </span>
            </h1>

            {/* Gold Category / Credentials Strip */}
            <div className="hero-kb-orange-strip hero-seq-1">
              <span className="cred-item">DIRECTOR – AARYA INNOVTECH PVT. LTD.</span>
              <span className="cred-sep" aria-hidden="true"> • </span>
              <span className="cred-item cred-item-line2">
                PROPRIETOR – AARYA TECHNOLOGIES • <span className="nowrap-loc">📍 NASHIK, INDIA</span>
              </span>
            </div>

            {/* Subtitle */}
            <h2 className="hero-kb-subtitle hero-seq-2">
              Industrialist | Entrepreneur | Technology Leader
            </h2>

            {/* Executive Bio Description */}
            <p className="hero-kb-description hero-seq-3">
              Mrs. Sujata Prashant Bachhav is the Director of <strong>Aarya Innovtech Pvt. Ltd.</strong>, bringing
              over <strong>16+ years of professional leadership</strong> in industrial automation, eco-friendly sanitation technologies,
              enterprise management, research & development, and government tendering.
            </p>

            {/* Delicate Editorial Divider */}
            <div className="hero-editorial-divider hero-line-anim" aria-hidden="true"></div>

            {/* Bottom 4-Column Stat Highlight Cards */}
            <div className="hero-stat-cards-grid">
              <div className="hero-stat-card reveal-on-scroll reveal-delay-1">
                <div className="hero-stat-icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="6" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                </div>
                <div className="hero-stat-info">
                  <span className="hero-stat-val">
                    <CountUpNumber start={0} end={16} suffix="+ Years" duration={1100} />
                  </span>
                  <span className="hero-stat-lbl">Professional Experience</span>
                </div>
              </div>

              <div className="hero-stat-card reveal-on-scroll reveal-delay-2">
                <div className="hero-stat-icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>
                <div className="hero-stat-info">
                  <span className="hero-stat-val">B.E. Electronics</span>
                  <span className="hero-stat-lbl">
                    <CountUpNumber start={1990} end={2004} prefix="Batch of " duration={1150} />
                  </span>
                </div>
              </div>

              <div className="hero-stat-card reveal-on-scroll reveal-delay-3">
                <div className="hero-stat-icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </div>
                <div className="hero-stat-info">
                  <span className="hero-stat-val">Aarya Technologies</span>
                  <span className="hero-stat-lbl">
                    <CountUpNumber start={1998} end={2012} prefix="Established " duration={1200} />
                  </span>
                </div>
              </div>

              <div className="hero-stat-card reveal-on-scroll reveal-delay-4">
                <div className="hero-stat-icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18" />
                    <path d="M14 9h3" />
                    <path d="M14 13h3" />
                    <path d="M14 17h3" />
                  </svg>
                </div>
                <div className="hero-stat-info">
                  <span className="hero-stat-val">Aarya Innovtech</span>
                  <span className="hero-stat-lbl">
                    <CountUpNumber start={2005} end={2019} prefix="Incorporated " duration={1250} />
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Buttons Row */}
            <div className="hero-kb-btn-row hero-seq-4">
              <a href="#about" className="kb-btn-dark" onClick={(e) => handleNavClick('about', e)}>
                <SlideSwapText>Explore My Journey</SlideSwapText> <span className="btn-arrow">→</span>
              </a>
              <a href="#awards" className="kb-btn-orange" onClick={(e) => handleNavClick('awards', e)}>
                <SlideSwapText>View Awards</SlideSwapText>
                <svg className="btn-trophy-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
              </a>
              <a href="#contact" className="kb-btn-outline" onClick={(e) => handleNavClick('contact', e)}>
                <SlideSwapText>Let's Connect</SlideSwapText> <span className="btn-arrow">→</span>
              </a>
            </div>

            {/* Domain Categories Strip */}
            <div className="hero-kb-domains hero-seq-5">
              <span className="hero-domain-chip">INDUSTRIAL AUTOMATION</span>
              <span className="hero-domain-sep" aria-hidden="true">•</span>
              <span className="hero-domain-chip">SMART SANITATION</span>
              <span className="hero-domain-sep" aria-hidden="true">•</span>
              <span className="hero-domain-chip">GeM TENDERING</span>
              <span className="hero-domain-sep" aria-hidden="true">•</span>
              <span className="hero-domain-chip">MAKE IN MAHARASHTRA</span>
            </div>
          </div>
        </div>
      </section>


      {/* --------------------------------------------------------------------------
          3. ABOUT SECTION (Clean Ivory Executive Profile — Centered Title,
             Left Framed Portrait, Responsive Cards, Site-Wide Colour Match)
          -------------------------------------------------------------------------- */}
      <section id="about" className="about-editorial-section">
        <div className="container">
          <div className="about-centered-eyebrow-wrap reveal-on-scroll">
            <span className="about-eyebrow">
              <span className="about-eyebrow-line" aria-hidden="true"></span>
              <LetterRevealText text="Executive Profile" stepMs={26} />
              <span className="about-eyebrow-line about-eyebrow-line-right" aria-hidden="true"></span>
            </span>
          </div>

          <div className="about-clean-split">
            {/* Right Column (Desktop / After Photo Mobile): Editorial Bio + Metrics */}
            <div className="about-bio-col reveal-on-scroll">

              <h2 className="about-know-heading reveal-on-scroll about-ed-1">
                <LetterRevealText text="Get to know" startIndex={0} stepMs={18} />{' '}
                <span className="about-know-accent">
                  <LetterRevealText text="Mrs. Sujata Prashant Bachhav" startIndex={11} stepMs={18} />
                </span>
              </h2>

              <div className="about-bio-paragraphs">
                <p className="reveal-on-scroll about-ed-2">
                  An accomplished Industrialist and Technology Leader based in Nashik, Maharashtra, she leads enterprise operations, R&amp;D, automation programming, admin &amp; finance, and government tendering on the <strong>GeM Portal</strong>.
                </p>
                <p className="reveal-on-scroll about-ed-3">
                  Driven by a commitment to indigenous engineering under <em>Make in India</em>, she builds reliable, sustainable solutions for public infrastructure while mentoring women in STEM and modern manufacturing.
                </p>
              </div>

              <div className="about-exec-metrics reveal-on-scroll about-ed-3">
                <div className="about-metric-item">
                  <span className="about-metric-kicker">MORE THAN</span>
                  <span className="about-metric-val">
                    <CountUpNumber start={0} end={16} duration={1100} />
                    <span className="about-metric-unit">+ Yrs</span>
                  </span>
                  <span className="about-metric-lbl">INDUSTRIAL LEADERSHIP</span>
                </div>
                <div className="about-metric-item">
                  <span className="about-metric-kicker">ESTABLISHED</span>
                  <span className="about-metric-val">
                    <CountUpNumber start={1998} end={2012} duration={1200} />
                    <span className="about-metric-unit"> Est.</span>
                  </span>
                  <span className="about-metric-lbl">AARYA TECHNOLOGIES</span>
                </div>
                <div className="about-metric-item">
                  <span className="about-metric-kicker">INCORPORATED</span>
                  <span className="about-metric-val">
                    <CountUpNumber start={2005} end={2019} duration={1250} />
                    <span className="about-metric-unit"> Inc.</span>
                  </span>
                  <span className="about-metric-lbl">AARYA INNOVTECH PVT. LTD.</span>
                </div>
              </div>

              <blockquote className="about-leadership-quote reveal-on-scroll about-ed-4">
                <span className="about-quote-glyph" aria-hidden="true">&#8220;</span>
                <WordRevealText text="“Engineering indigenous solutions with purpose, precision, and impact.”" />
              </blockquote>

              <div className="about-roles-block reveal-on-scroll about-ed-5">
                <span className="about-block-label">Government &amp; Industry Leadership</span>
                <div className="about-roles-grid">
                  <div className="about-role-frosted-card about-role-card-1">
                    <span className="about-role-frosted-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18" />
                        <path d="M5 21V7l7-4 7 4v14" />
                        <path d="M9 21v-6h6v6" />
                        <path d="M9 10h.01" />
                        <path d="M15 10h.01" />
                      </svg>
                    </span>
                    <div className="about-role-entry">
                      <strong className="about-role-org">Industry Skill Development</strong>
                      <span className="about-role-pos">Executive Member • Government of Maharashtra</span>
                    </div>
                  </div>
                  <div className="about-role-frosted-card about-role-card-2">
                    <span className="about-role-frosted-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="8" r="5" />
                        <path d="M8.5 13 7 21l5-3 5 3-1.5-8" />
                      </svg>
                    </span>
                    <div className="about-role-entry">
                      <strong className="about-role-org">Laghu Udyog Bharati (LUB), Nashik</strong>
                      <span className="about-role-pos">Executive Member &amp; GeM Coordinator</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="about-focus-strip reveal-on-scroll about-ed-6">
                <span className="about-block-label">Core Focus Areas</span>
                <div className="about-focus-pill">
                  <span>GeM Tendering</span>
                  <span className="about-focus-dot" aria-hidden="true">•</span>
                  <span>Automation Programming</span>
                  <span className="about-focus-dot" aria-hidden="true">•</span>
                  <span>R&amp;D</span>
                  <span className="about-focus-dot" aria-hidden="true">•</span>
                  <span>Admin &amp; Finance</span>
                  <span className="about-focus-dot" aria-hidden="true">•</span>
                  <span>Operations</span>
                </div>
              </div>

              <div className="about-cta-row reveal-on-scroll about-ed-7">
                <a href="#journey" className="btn-about-primary" onClick={(e) => handleNavClick('journey', e)}>
                  <SlideSwapText>Explore Journey</SlideSwapText>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
                <a href="#contact" className="btn-about-link" onClick={(e) => handleNavClick('contact', e)}>
                  <SlideSwapText>Connect</SlideSwapText>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* Left Column (Desktop / Mobile): Framed Portrait with Burgundy & Gold Border */}
            <div className="about-photo-col reveal-on-scroll">
              <div className="about-portrait-stage">
                <span className="about-portrait-glow" aria-hidden="true"></span>
                <div className="about-photo-frame">
                  <button
                    type="button"
                    className="about-photo-btn"
                    onClick={() => setIsAboutPhotoOpen(true)}
                    aria-label="Open full portrait photo"
                  >
                    <img
                      src="/images/about-sujata-portrait.jpg"
                      alt="Mrs. Sujata Prashant Bachhav"
                      className="about-portrait-photo"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------------
          5. MY JOURNEY: 3-PHASE EXECUTIVE GRID (Clean, Zero Scrollbar)
          -------------------------------------------------------------------------- */}
      <section id="journey" className="journey-section">
        <div className="container journey-clean-container">
          <div className="journey-hero-header reveal-on-scroll">
            <h2 className="journey-hero-title">
              <span className="journey-title-prefix">
                <LetterRevealText text="My Journey:" startIndex={0} stepMs={20} />
              </span>{' '}
              <span className="journey-title-name">
                <LetterRevealText text="From Employee to Entrepreneur" startIndex={11} stepMs={16} />
              </span>
            </h2>
            <div className="journey-heading-accent-line" aria-hidden="true"></div>
            <p className="journey-hero-subtitle">
              Engineering Leadership • Industrial Automation • Sustainable Tech
            </p>
          </div>

          <div className="journey-phases-grid">
            {JOURNEY_PHASES.map((phase, idx) => (
              <article
                key={phase.id}
                className={`journey-phase-col reveal-on-scroll reveal-delay-${idx + 1} ${idx === 2 ? 'is-current-phase' : ''}`}
              >
                <span className="journey-phase-watermark" aria-hidden="true">{phase.num}</span>
                <div className="journey-phase-head">
                  <div className="journey-phase-meta">
                    <span className="journey-phase-step">{phase.step}</span>
                    <span className="journey-phase-period">{phase.period}</span>
                  </div>
                  <div className="journey-phase-title-row">
                    <span className="journey-phase-icon" aria-hidden="true">
                      {idx === 0 && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="4" y="4" width="16" height="16" rx="2" />
                          <rect x="9" y="9" width="6" height="6" />
                          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                        </svg>
                      )}
                      {idx === 1 && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2L15 8.5L22 9.3L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.3L9 8.5L12 2Z" />
                        </svg>
                      )}
                      {idx === 2 && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9h.01M9 13h.01M9 17h.01" />
                        </svg>
                      )}
                    </span>
                    <h3 className="journey-phase-title">{phase.title}</h3>
                  </div>
                </div>

                <div className="journey-phase-timeline">
                  {phase.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className={`journey-step-item ${item.year === 'Today' ? 'is-today' : ''}`}
                      style={{ '--step-idx': itemIdx }}
                    >
                      <span className="journey-step-dot" aria-hidden="true"></span>
                      <span className="journey-step-year">{item.year}</span>
                      <h4 className="journey-step-title">{item.title}</h4>
                      <p className="journey-step-desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="journey-phase-footer">
                  <div className="journey-footer-top">
                    <span className="journey-footer-dot" aria-hidden="true"></span>
                    <div className="journey-footer-tags">
                      {phase.tags.map((chip, chipIdx) => (
                        <React.Fragment key={chip}>
                          {chipIdx > 0 && (
                            <span className="journey-footer-sep" aria-hidden="true">•</span>
                          )}
                          <span className="journey-footer-chip">
                            {chip === '40+ Workforce' ? (
                              <CountUpNumber start={0} end={40} suffix="+ Workforce" duration={1100} />
                            ) : chip === '17+ States' ? (
                              <CountUpNumber start={0} end={17} suffix="+ States" duration={1100} />
                            ) : (
                              chip
                            )}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <p className="journey-footer-summary">{phase.summary}</p>
                </div>

                {idx < 2 && (
                  <span className="journey-card-connector" aria-hidden="true">
                    ›
                  </span>
                )}
              </article>
            ))}
          </div>

          <div className="journey-bottom-cta reveal-on-scroll">
            <a
              href="#awards"
              className="btn-journey-clean-cta"
              onClick={(e) => handleNavClick('awards', e)}
            >
              <SlideSwapText>Explore Awards</SlideSwapText>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------------
          5. AWARDS & RECOGNITION (3-Column Corporate Executive Showcase)
          -------------------------------------------------------------------------- */}
      <section id="awards" className="awards-page-section">
        <div className="container awards-editorial-container">
          <div className="awards-clean-header reveal-on-scroll">
            <h2 className="awards-clean-title">
              <span className="awards-title-prefix">
                <LetterRevealText text="Awards" startIndex={0} stepMs={30} />
              </span>{' '}
              <span className="awards-title-amp">&amp;</span>{' '}
              <span className="awards-title-accent">
                <LetterRevealText text="Recognition" startIndex={7} stepMs={26} />
              </span>
            </h2>
            <span className="awards-heading-underline" aria-hidden="true"></span>
            <p className="awards-clean-subtitle">
              Celebrating Excellence, Leadership &amp; Innovation.
            </p>
          </div>

          <div className="awards-three-col-showcase">
            {/* Left Column: 4 Animated Award Cards (Slide Left -> Right) */}
            <div className="awards-side-col awards-col-left reveal-on-scroll reveal-delay-1">
              {AWARDS_LIST.slice(0, 4).map((award, idx) => (
                <article
                  key={award.id}
                  className={`award-editorial-entry award-card-anim award-delay-${idx + 1}`}
                >
                  <div className="award-card-head">
                    <span className="award-entry-year">{award.year}</span>
                  </div>
                  <h3 className="award-entry-title">{award.title}</h3>
                  <p className="award-entry-desc">{award.citation}</p>
                </article>
              ))}
            </div>

            {/* Center Column: Award Ceremony Photos Gallery (Fade & Zoom-in) */}
            <div className="awards-center-gallery reveal-on-scroll reveal-delay-2">
              {AWARD_CEREMONY_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  className={`award-gallery-tile award-tile-anim award-tile-delay-${idx + 1}`}
                  onClick={() => openAwardPhoto(idx)}
                  aria-label={`View photo: ${photo.title}`}
                  title={photo.title}
                >
                  <span className="award-tile-media">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      style={{ objectPosition: photo.objectPos || 'center 25%' }}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="award-tile-caption">{photo.shortTitle}</span>
                </button>
              ))}
            </div>

            {/* Right Column: 4 Animated Award Cards (Slide Right -> Left) */}
            <div className="awards-side-col awards-col-right reveal-on-scroll reveal-delay-3">
              {AWARDS_LIST.slice(4, 8).map((award, idx) => (
                <article
                  key={award.id}
                  className={`award-editorial-entry award-card-anim award-delay-${idx + 1}`}
                >
                  <div className="award-card-head">
                    <span className="award-entry-year">{award.year}</span>
                  </div>
                  <h3 className="award-entry-title">{award.title}</h3>
                  <p className="award-entry-desc">{award.citation}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------------
          5.5. GALLERY SECTION (Executive Editorial 3D Card Showcase)
          -------------------------------------------------------------------------- */}
      <section id="gallery" ref={gallerySectionRef} className="gallery-only-section">
        <div className="container gallery-only-container gallery-3d-layout">
          <div className="gallery-clean-header reveal-on-scroll">
            <h2 className="gallery-clean-title">
              <span className="gallery-title-prefix">
                <LetterRevealText text="Gallery" startIndex={0} stepMs={34} />
              </span>
            </h2>
            <span className="gallery-header-rule" aria-hidden="true"></span>
            <p className="gallery-header-subtitle">Leadership • Events • Community</p>
          </div>

          <div
            className="gallery-3d-stage"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setIsSpotlightPaused(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setIsSpotlightPaused(false);
            }}
            onTouchStart={handleGalleryTouchStart}
            onTouchMove={handleGalleryTouchMove}
            onTouchEnd={handleGalleryTouchEnd}
            onKeyDown={handleGalleryKeyDown}
          >
            <div className="gallery-3d-viewport">
              <div className="gallery-3d-track">
                {GALLERY_PHOTOS.map((photo, idx) => {
                  const total = GALLERY_PHOTOS.length;
                  let offset = idx - featuredGalleryIndex;
                  if (offset > total / 2) offset -= total;
                  if (offset < -total / 2) offset += total;

                  let posClass = 'is-far-right';
                  if (offset === 0) posClass = 'is-center';
                  else if (offset === -1) posClass = 'is-prev-1';
                  else if (offset === 1) posClass = 'is-next-1';
                  else if (offset === -2) posClass = 'is-prev-2';
                  else if (offset === 2) posClass = 'is-next-2';
                  else if (offset < 0) posClass = 'is-far-left';

                  const isCenter = offset === 0;
                  const isHidden =
                    posClass === 'is-far-left' || posClass === 'is-far-right';

                  return (
                    <button
                      key={photo.id}
                      type="button"
                      className={`gallery-3d-card ${posClass}`}
                      onClick={() => {
                        if (touchMovedRef.current) {
                          touchMovedRef.current = false;
                          return;
                        }
                        if (isCenter) openGalleryPhoto(idx);
                        else selectFeaturedPhoto(idx);
                      }}
                      tabIndex={isHidden ? -1 : 0}
                      aria-hidden={isHidden ? 'true' : undefined}
                      aria-label={
                        isCenter
                          ? `Open full screen photo: ${photo.title}`
                          : `Bring ${photo.title} to center`
                      }
                    >
                      <span className="gallery-3d-matte">
                        <img
                          src={photo.src}
                          alt={isHidden ? '' : photo.title}
                          style={{ objectPosition: photo.objectPos }}
                          loading="eager"
                          decoding="sync"
                          fetchPriority={
                            isCenter || posClass === 'is-prev-1' || posClass === 'is-next-1'
                              ? 'high'
                              : 'auto'
                          }
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="gallery-3d-floor-shadow" aria-hidden="true"></span>
            </div>

            {/* Clean 1-line caption below slider — zero overlay on photos */}
            <div key={activeGalleryPhoto.id} className="gallery-3d-caption" aria-live="polite">
              <span className="gallery-3d-caption-cat">{activeGalleryPhoto.category}</span>
              <span className="gallery-3d-caption-sep" aria-hidden="true">•</span>
              <span className="gallery-3d-caption-title">{activeGalleryPhoto.title}</span>
            </div>

            {/* Arrows Only Below Slider */}
            <div
              className="gallery-3d-controls"
              onTouchStart={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              onTouchEnd={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="gallery-3d-ctrl-arrow"
                onClick={(e) => {
                  e.stopPropagation();
                  stepFeaturedPhoto(-1);
                }}
                aria-label="Previous photo"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                className="gallery-3d-ctrl-arrow"
                onClick={(e) => {
                  e.stopPropagation();
                  stepFeaturedPhoto(1);
                }}
                aria-label="Next photo"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------------
          6. CONTACT SECTION (Clean Executive Directory & Inquiry Form)
          -------------------------------------------------------------------------- */}
      <section id="contact" className="contact-corporate-section">
        <div className="container">
          <div className="contact-header-centered reveal-on-scroll">
            <h2 className="contact-main-heading">
              <span className="contact-title-prefix">
                <LetterRevealText text="Contact" startIndex={0} stepMs={22} />
              </span>{' '}
              <span className="contact-title-name">
                <LetterRevealText text="Mrs. Sujata Bachhav" startIndex={7} stepMs={18} />
              </span>
            </h2>
            <span className="contact-heading-underline" aria-hidden="true"></span>
            <p className="contact-sub-tagline">
              <span>Director — Aarya Innovtech Pvt. Ltd.</span>
              <span className="contact-sub-sep" aria-hidden="true"> • </span>
              <span>Proprietor — Aarya Technologies</span>
            </p>
          </div>

          <div className="contact-layout-grid">
            {/* Left Card: Simple, Clean Direct Contact Details */}
            <div className="contact-info-card reveal-on-scroll reveal-delay-1">
              <div className="contact-card-simple-head">
                <h3 className="contact-card-title">Get in Touch</h3>
                <p className="contact-card-sublabel">Executive Office — Nashik, Maharashtra</p>
              </div>

              <div className="contact-clean-list">
                <div className="channel-row">
                  <div className="channel-icon-cube" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div className="channel-content-block">
                    <div className="ch-tag">Email</div>
                    <a href="mailto:Director@aaryainnovtech.com" className="ch-value">
                      Director@aaryainnovtech.com
                    </a>
                  </div>
                </div>

                <div className="channel-row">
                  <div className="channel-icon-cube" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="channel-content-block">
                    <div className="ch-tag">Phone</div>
                    <a href="tel:+919923810197" className="ch-value">
                      +91 9923810197
                    </a>
                  </div>
                </div>

                <div className="channel-row">
                  <div className="channel-icon-cube" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </div>
                  <div className="channel-content-block">
                    <div className="ch-tag">Websites</div>
                    <div className="ch-links-inline">
                      <a href="https://aaryainnovtech.com/" target="_blank" rel="noreferrer" className="ch-value">
                        aaryainnovtech.com
                      </a>
                      <span className="dot-sep">•</span>
                      <a href="http://www.theaaryatechnologies.com" target="_blank" rel="noreferrer" className="ch-value">
                        theaaryatechnologies.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="channel-row">
                  <div className="channel-icon-cube" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="channel-content-block">
                    <div className="ch-tag">Locations</div>
                    <div className="ch-value address-text">
                      <strong>Factory:</strong> S-27, Near Emerson, <span className="nowrap-loc">Ambad MIDC - 422010</span>
                    </div>
                    <div className="ch-sub-address">
                      <strong>Nashik Office:</strong> Sayali Darshan A, <span className="nowrap-loc">Panchavati - 422003</span>
                    </div>
                    <div className="ch-sub-address ch-sub-address-wrap">
                      <strong>Mumbai Office:</strong> Flat No.C-03, Maharashtra CHS Ltd., <span className="nowrap-loc">Parel, Mumbai - 400012</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contact-actions-footer">
                <a
                  href="https://wa.me/919923810197?text=Hello%20Mrs.%20Sujata%20Bachhav%2C%20I%20would%20like%20to%20connect%20with%20you."
                  target="_blank"
                  rel="noreferrer"
                  className="contact-clean-pill primary-wa"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/sujata-bachhav-8a84a0442?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-clean-pill"
                  title="Connect on LinkedIn"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.01-3.28 1.64 1.64 0 0 0 .01 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/sujatajadhavbachhav?evlk=Z2F3Nm5qamFnZDNh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-clean-pill"
                  title="Follow on Instagram"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Right Card: Clean Inquiry Form */}
            <div className="contact-form-card reveal-on-scroll reveal-delay-2">
              <div className="contact-card-simple-head">
                <h3 className="contact-card-title">Send an Inquiry</h3>
                <p className="contact-card-sublabel">Business Partnerships, GeM Tenders &amp; Consultations</p>
              </div>

              <form onSubmit={handleFormSubmit} noValidate className="contact-corporate-form">
                <div className="form-two-col">
                  <div className="field-group">
                    <label className="field-label">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Full name"
                      className="form-control-input"
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        if (formError) setFormError('');
                      }}
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label">Organization / Institution</label>
                    <input
                      type="text"
                      placeholder="Company or department"
                      className="form-control-input"
                      value={clientOrg}
                      onChange={(e) => setClientOrg(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label">Inquiry Scope</label>
                  <select
                    className="form-control-input"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                  >
                    <option value="Executive Consultation / Business Partnership">Executive Consultation / Business Partnership</option>
                    <option value="Government Tender / GeM Collaboration">Government Tender / GeM Collaboration</option>
                    <option value="Industrial Automation & R&D Inquiry">Industrial Automation &amp; R&amp;D Inquiry</option>
                    <option value="Keynote / Institutional Invitation">Keynote / Institutional Invitation</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="field-group">
                  <label className="field-label">Message</label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Briefly share your inquiry, project scope, or schedule..."
                    className="form-control-input"
                    value={clientMsg}
                    onChange={(e) => {
                      setClientMsg(e.target.value);
                      if (formError) setFormError('');
                    }}
                  />
                </div>

                {formError && (
                  <div className="contact-error-banner" role="alert">
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-contact-submit"
                >
                  <span>Send Inquiry</span>
                  <span aria-hidden="true">→</span>
                </button>

                {formSubmitted && (
                  <div className="contact-success-banner">
                    <span className="success-icon">✓</span>
                    <span>Inquiry ready! Opening WhatsApp to connect directly.</span>
                  </div>
                )}

                <p className="contact-form-note">
                  Direct executive response via official email or WhatsApp.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------------
          7. MINIMAL CORPORATE FOOTER
          -------------------------------------------------------------------------- */}
      <footer className="site-corporate-footer">
        <div className="container">
          <div className="footer-centered-wrap reveal-on-scroll">
            <div className="footer-brand-title">
              <span className="brand-first">
                <LetterRevealText text="SUJATA" startIndex={0} stepMs={26} />{' '}
              </span>
              <span className="brand-last">
                <LetterRevealText text="BACHHAV" startIndex={6} stepMs={26} />
              </span>
              <span className="footer-brand-dot">.</span>
            </div>
            <span className="footer-heading-underline" aria-hidden="true"></span>

            <nav className="footer-nav-links" aria-label="Footer Navigation">
              <a href="#home" onClick={(e) => handleNavClick('home', e)}>Home</a>
              <a href="#about" onClick={(e) => handleNavClick('about', e)}>About</a>
              <a href="#journey" onClick={(e) => handleNavClick('journey', e)}>Journey</a>
              <a href="#awards" onClick={(e) => handleNavClick('awards', e)}>Awards</a>
              <a href="#gallery" onClick={(e) => handleNavClick('gallery', e)}>Gallery</a>
              <a href="#contact" onClick={(e) => handleNavClick('contact', e)}>Contact</a>
            </nav>

            <div className="footer-copyright-row">
              <span className="footer-copy-owner">© 2026 Mrs. Sujata Prashant Bachhav</span>
              <span className="footer-copy-loc">Nashik, Maharashtra, India</span>
            </div>

            <button
              type="button"
              className="footer-back-to-top"
              onClick={() => handleNavClick('home')}
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Award Felicitation Photos with Prev / Next Navigation */}
      {selectedAwardPhoto && (
        <div
          className="award-photo-modal-backdrop"
          onClick={() => setSelectedAwardIndex(null)}
        >
          <div
            className="award-photo-modal-content"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleAwardTouchStart}
            onTouchEnd={handleAwardTouchEnd}
          >
            <div className="award-photo-modal-header">
              <h3 className="award-photo-modal-title">
                <span className="award-modal-badge-dot" aria-hidden="true"></span>
                <span>{selectedAwardPhoto.title}</span>
              </h3>
              <div className="award-modal-header-actions">
                <span className="award-modal-counter">
                  {selectedAwardIndex + 1} / {AWARD_CEREMONY_PHOTOS.length}
                </span>
                <button
                  type="button"
                  className="award-photo-close-btn"
                  onClick={() => setSelectedAwardIndex(null)}
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="award-photo-modal-body">
              <button
                type="button"
                className="award-modal-nav-btn award-modal-nav-prev"
                onClick={() => stepAwardPhoto(-1)}
                aria-label="Previous award photo"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <img
                key={selectedAwardPhoto.id}
                src={selectedAwardPhoto.src}
                alt={selectedAwardPhoto.title}
              />

              <button
                type="button"
                className="award-modal-nav-btn award-modal-nav-next"
                onClick={() => stepAwardPhoto(1)}
                aria-label="Next award photo"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
            <div className="award-photo-modal-footer">
              <p className="award-photo-modal-desc">
                {selectedAwardPhoto.desc}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal with Photo Info & Navigation for Gallery */}
      {selectedGalleryPhoto && (
        <div
          className="gallery-lightbox-backdrop"
          onClick={() => setSelectedGalleryIndex(null)}
        >
          <div
            className="gallery-lightbox-frame"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setSelectedGalleryIndex(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <div
              className="gallery-lightbox-media"
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartXRef.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartXRef.current;
                touchStartXRef.current = null;
                if (Math.abs(dx) > 36) stepGalleryPhoto(dx < 0 ? 1 : -1);
              }}
            >
              <button
                type="button"
                className="gallery-nav-btn gallery-nav-prev"
                onClick={() => stepGalleryPhoto(-1)}
                aria-label="Previous photo"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <img
                key={selectedGalleryPhoto.id}
                src={selectedGalleryPhoto.src}
                alt={selectedGalleryPhoto.title}
                className="gallery-lightbox-img"
              />

              <button
                type="button"
                className="gallery-nav-btn gallery-nav-next"
                onClick={() => stepGalleryPhoto(1)}
                aria-label="Next photo"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            <div className="gallery-lightbox-info">
              <div className="gallery-lightbox-info-top">
                <span className="gallery-info-category">{selectedGalleryPhoto.category}</span>
                <span className="gallery-info-counter">
                  {selectedGalleryIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
              </div>
              <h3 className="gallery-info-title">{selectedGalleryPhoto.title}</h3>
              <p className="gallery-info-desc">{selectedGalleryPhoto.desc}</p>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for About Executive Portrait */}
      {isAboutPhotoOpen && (
        <div
          className="gallery-lightbox-backdrop"
          onClick={() => setIsAboutPhotoOpen(false)}
        >
          <div
            className="gallery-lightbox-frame about-portrait-lightbox"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setIsAboutPhotoOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="gallery-lightbox-media">
              <img
                src="/images/about-sujata-portrait.jpg"
                alt="Mrs. Sujata Prashant Bachhav — Director, Aarya Innovtech Pvt. Ltd."
                className="gallery-lightbox-img about-lightbox-img"
              />
            </div>

            <div className="gallery-lightbox-info">
              <div className="gallery-lightbox-info-top">
                <span className="gallery-info-category">Executive Profile</span>
              </div>
              <h3 className="gallery-info-title">Mrs. Sujata Prashant Bachhav</h3>
              <p className="gallery-info-desc">
                Director — Aarya Innovtech Pvt. Ltd. • Proprietor — Aarya Technologies, Nashik
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Section Navigation Arrows (< >) — Desktop & Mobile */}
      {!selectedAwardPhoto && !selectedGalleryPhoto && !isAboutPhotoOpen && (
        <div className="section-nav-arrows" aria-label="Section navigation">
          <button
            type="button"
            className="section-nav-arrow-btn"
            onClick={() => handleStepSection(-1)}
            disabled={!canGoPrevSection}
            aria-label="Previous section"
            title="Previous section"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="section-nav-arrow-btn"
            onClick={() => handleStepSection(1)}
            disabled={!canGoNextSection}
            aria-label="Next section"
            title="Next section"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
