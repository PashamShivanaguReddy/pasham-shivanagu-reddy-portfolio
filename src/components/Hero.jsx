import React, { useState, useEffect } from 'react';

const roles = ['Computer Science Student', 'Java Backend Developer', 'Open Source Contributor'];

const highlightCards = [
  {
    id: 'about',
    section: 'ABOUT',
    title: 'Meet the person behind the code.',
    description: 'A computer science student who enjoys turning complex ideas into useful software.',
    link: '#about',
    linkLabel: 'A little about me'
  },
  {
    id: 'focus',
    section: 'TECHNICAL FOCUS',
    title: 'Backend at the core. Full-stack when needed.',
    description: 'Java, Spring Boot, REST APIs, data stores, cloud, and a growing interest in applied AI.',
    link: '#skills',
    linkLabel: 'Explore the toolkit'
  },
  {
    id: 'experience',
    section: 'EXPERIENCE',
    title: 'Learning through real work.',
    description: 'Open-source collaboration and hands-on engineering internships.',
    link: '#experience',
    linkLabel: 'View experience'
  },
  {
    id: 'projects',
    section: 'PROJECTS',
    title: 'Ideas turned into working systems.',
    description: 'A growing collection of fintech, productivity, and data-driven applications.',
    link: '#projects',
    linkLabel: 'See selected work'
  },
  {
    id: 'skills',
    section: 'SKILLS',
    title: 'A toolkit built by doing.',
    description: 'Backend engineering, APIs, databases, frontend development, and practical tools.',
    link: '#skills',
    linkLabel: 'Browse skills'
  },
  {
    id: 'achievements',
    section: 'ACHIEVEMENTS',
    title: 'Progress made one problem at a time.',
    description: 'Problem-solving milestones, hackathons, certifications, and open-source contributions.',
    link: '#achievements',
    linkLabel: 'See the highlights'
  }
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [cardIndex, setCardIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  );

  useEffect(() => {
    const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let transitionTimeout;
    let interval;

    const stopRotation = () => {
      clearInterval(interval);
      clearTimeout(transitionTimeout);
      interval = undefined;
      transitionTimeout = undefined;
    };

    const startRotation = () => {
      if (motionPreference?.matches || interval) {
        return;
      }

      interval = setInterval(() => {
        setFade(false);
        transitionTimeout = setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setFade(true);
        }, 250);
      }, 4000);
    };

    const handleMotionChange = (event) => {
      if (event.matches) {
        stopRotation();
        setFade(true);
      } else {
        startRotation();
      }
    };

    startRotation();
    motionPreference?.addEventListener?.('change', handleMotionChange);

    return () => {
      stopRotation();
      motionPreference?.removeEventListener?.('change', handleMotionChange);
    };
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!motionPreference) {
      return undefined;
    }

    const handleMotionChange = (event) => setIsReducedMotion(event.matches);
    motionPreference.addEventListener?.('change', handleMotionChange);

    return () => motionPreference.removeEventListener?.('change', handleMotionChange);
  }, []);

  useEffect(() => {
    if (isPaused || isHovered || isFocused || isReducedMotion) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCardIndex((currentIndex) => (currentIndex + 1) % highlightCards.length);
    }, 6500);

    return () => window.clearTimeout(timer);
  }, [cardIndex, isFocused, isHovered, isPaused, isReducedMotion]);

  const showPreviousCard = () => {
    setCardIndex((currentIndex) => (currentIndex - 1 + highlightCards.length) % highlightCards.length);
  };

  const showNextCard = () => {
    setCardIndex((currentIndex) => (currentIndex + 1) % highlightCards.length);
  };

  const handleCarouselBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocused(false);
    }
  };

  const currentCard = highlightCards[cardIndex];

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true"></span>
            Hyderabad, Telangana <span aria-hidden="true">/</span> Software Developer
          </p>
          <h1 id="hero-title">Hi, I&apos;m <span>Pasham Shivanagu Reddy</span></h1>
          <h2 className={fade ? 'fade-in' : 'fade-out'}>
            <span className="role-text" aria-live="off">{roles[roleIndex]}</span>
          </h2>
          <p className="hero-description">
            I build reliable web applications and backend systems with Java, Spring Boot, React, SQL, and a problem-solving mindset.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn">
              Explore projects <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a href="https://drive.google.com/file/d/1U5wUJIMej9BEpmbtkxbojgzxenPUO1NT/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Open Resume</a>
          </div>
        </div>

        <aside
          className="hero-aside"
          aria-label="Portfolio highlights"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={handleCarouselBlur}
        >
          <div className="hero-aside-top">
            <span className="hero-aside-status"><span aria-hidden="true"></span> PORTFOLIO SNAPSHOT</span>
            <span className="hero-aside-index">{String(cardIndex + 1).padStart(2, '0')} / 06</span>
          </div>
          <div className="hero-card-content" key={currentCard.id}>
            <p className="hero-card-section">{currentCard.section}</p>
            <h3 className="hero-aside-title">{currentCard.title}</h3>
            <p className="hero-card-description">{currentCard.description}</p>
            <a className="hero-card-link" href={currentCard.link}>
              {currentCard.linkLabel} <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div className="hero-carousel-controls">
            <div className="hero-carousel-buttons">
              <button type="button" className="hero-carousel-button" onClick={showPreviousCard} aria-label="Previous highlight">
                <i className="fas fa-arrow-left" aria-hidden="true"></i>
              </button>
              <button type="button" className="hero-carousel-button" onClick={showNextCard} aria-label="Next highlight">
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                className="hero-carousel-button hero-carousel-pause"
                onClick={() => setIsPaused((paused) => !paused)}
                aria-label={isPaused ? 'Resume automatic highlights' : 'Pause automatic highlights'}
                aria-pressed={isPaused}
              >
                <i className={isPaused ? 'fas fa-play' : 'fas fa-pause'} aria-hidden="true"></i>
              </button>
            </div>
            <div className="hero-carousel-indicators" aria-label="Choose a highlight">
              {highlightCards.map((card, index) => (
                <button
                  key={card.id}
                  type="button"
                  className="hero-carousel-indicator"
                  aria-label={`Show ${card.section.toLowerCase()} highlight`}
                  aria-current={index === cardIndex ? 'true' : undefined}
                  onClick={() => setCardIndex(index)}
                />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
