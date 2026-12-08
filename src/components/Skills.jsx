import React, { useState, useEffect, useRef } from 'react';

const Skills = () => {
  const [counts, setCounts] = useState({
    leetcode: 0,
    hackathons: 0,
    certifications: 0,
    openSource: 0
  });
  
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observedSection = sectionRef.current;

    if (
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      !observedSection ||
      typeof window.IntersectionObserver === 'undefined'
    ) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(observedSection);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    const finalCounts = {
      leetcode: 1500,
      hackathons: 2,
      certifications: 4,
      openSource: 1
    };

    const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let timer;

    if (motionPreference?.matches) {
      setCounts(finalCounts);
    } else {
      const duration = 2000;
      const steps = 60;
      let currentStep = 0;
      timer = setInterval(() => {
        currentStep += 1;
        const progress = currentStep / steps;
        setCounts({
          leetcode: Math.round(finalCounts.leetcode * progress),
          hackathons: Math.round(finalCounts.hackathons * progress),
          certifications: Math.round(finalCounts.certifications * progress),
          openSource: Math.round(finalCounts.openSource * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, duration / steps);
    }

    const handleMotionChange = (event) => {
      if (event.matches) {
        clearInterval(timer);
        setCounts(finalCounts);
      }
    };

    motionPreference?.addEventListener?.('change', handleMotionChange);

    return () => {
      clearInterval(timer);
      motionPreference?.removeEventListener?.('change', handleMotionChange);
    };
  }, [isVisible]);
  
  const skills = [
    {
      category: "Frontend",
      items: [
        { name: "HTML5", level: 90, icon: "fab fa-html5" },
        { name: "CSS3", level: 85, icon: "fab fa-css3-alt" },
        { name: "JavaScript", level: 80, icon: "fab fa-js-square" },
        { name: "React", level: 75, icon: "fab fa-react" },
      ]
    },
    {
      category: "Backend & APIs",
      items: [
        { name: "Spring Boot", level: 85, icon: "fas fa-leaf" },
        { name: "Spring Security", level: 80, icon: "fas fa-shield-alt" },
        { name: "Hibernate / JPA", level: 80, icon: "fas fa-database" },
        { name: "REST APIs", level: 82, icon: "fas fa-network-wired" },
      ]
    },
    {
      category: "Languages",
      items: [
        { name: "Java", level: 90, icon: "fab fa-java" },
        { name: "JavaScript", level: 75, icon: "fab fa-node-js" },
        { name: "SQL", level: 78, icon: "fas fa-database" },
        { name: "C", level: 65, icon: "fas fa-code" },
      ]
    },
    {
      category: "Databases & Cloud",
      items: [
        { name: "H2 Database", level: 78, icon: "fas fa-database" },
        { name: "MongoDB", level: 68, icon: "fas fa-leaf" },
        { name: "PostgreSQL", level: 72, icon: "fas fa-server" },
        { name: "AWS / Docker", level: 72, icon: "fab fa-aws" },
      ]
    },
    {
      category: "Tools & Core CS",
      items: [
        { name: "Git", level: 80, icon: "fab fa-git-alt" },
        { name: "GitHub", level: 82, icon: "fab fa-github" },
        { name: "Postman", level: 76, icon: "fas fa-rocket" },
        { name: "Maven", level: 74, icon: "fas fa-cube" },
      ]
    }
  ];

  return (
    <section id="skills" className={`section ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Skills & Achievements</h2>
        <div className="skills-grid">
          {skills.map((skillCategory, index) => (
            <div key={index} className="skill-category">
              <h3>{skillCategory.category}</h3>
              {skillCategory.items.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <div className="skill-icon">
                    <i className={skill.icon} aria-hidden="true"></i>
                  </div>
                  <div className="skill-content">
                    <span className="skill-name">{skill.name}</span>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        role="progressbar"
                        aria-label={`${skill.name} proficiency`}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-valuenow={skill.level}
                        style={{ '--skill-level': skill.level / 100 }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        
        <div className="achievements" id="achievements">
          <h3 className="section-title achievements-title">Resume Highlights</h3>
          <div className="achievements-grid">
            <a
              className="achievement-item achievement-item-link"
              href="https://leetcode.com/u/shivapasham55/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View LeetCode profile: 300 or more problems solved"
            >
              <div className="achievement-icon">
                <img
                  className="leetcode-logo"
                  src="https://cdn.simpleicons.org/leetcode/F89F1B"
                  alt=""
                />
              </div>
              <div className="achievement-number">300+</div>
              <div className="achievement-label">Problems Solved</div>
            </a>
            <a
              className="achievement-item achievement-item-link"
              href="https://leetcode.com/u/shivapasham55/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View LeetCode profile: rating"
            >
              <div className="achievement-icon">
                <img
                  className="leetcode-logo"
                  src="https://cdn.simpleicons.org/leetcode/F89F1B"
                  alt=""
                />
              </div>
              <div className="achievement-number">{counts.leetcode}+</div>
              <div className="achievement-label">LeetCode Rating</div>
            </a>
            <div className="achievement-item">
              <div className="achievement-icon">
                <i className="fas fa-trophy" aria-hidden="true"></i>
              </div>
              <div className="achievement-number">{counts.hackathons}</div>
              <div className="achievement-label">Hackathons Participated</div>
            </div>
            <div className="achievement-item">
              <div className="achievement-icon">
                <i className="fas fa-certificate" aria-hidden="true"></i>
              </div>
              <div className="achievement-number">{counts.certifications}</div>
              <div className="achievement-label">Certifications</div>
            </div>
            <a
              className="achievement-item achievement-item-link"
              href="https://github.com/BroadleafCommerce/BroadleafCommerce/issues/3114"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the open-source contribution on GitHub"
            >
              <div className="achievement-icon">
                <i className="fas fa-code-branch" aria-hidden="true"></i>
              </div>
              <div className="achievement-number">{counts.openSource}</div>
              <div className="achievement-label">Open Source Contributions</div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

