import moodmateTexture from '~/assets/moodmate-dashboard.png';
import showtimeTexture from '~/assets/showtime-home.png';
import eduablePreviewOne from '~/assets/eduable-preview-1.png';
import eduablePreviewTwo from '~/assets/eduable-preview-2.png';
import eduablePreviewThree from '~/assets/eduable-preview-3.png';
import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { useEffect, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';

// Prefetch draco decoader wasm
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: 'Designer + Developer',
    description: `Design portfolio of ${config.name} — a product designer working on web & mobile apps with a focus on motion, experience design, and accessibility.`,
  });
};

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectOne = useRef();
  const projectTwo = useRef();
  const projectThree = useRef();
  const details = useRef();

  useEffect(() => {
    const sections = [intro, projectOne, projectTwo, projectThree, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <ProjectSummary
        id="project-1"
        sectionRef={projectOne}
        visible={visibleSections.includes(projectOne.current)}
        index={1}
        title="MoodMate — Mental Health Tracker"
        description="A mental health tracker designed to support daily mood check-ins and personal wellbeing."
        buttons={[
          {
            label: 'Visit website',
            href: 'https://mood-mate-plum.vercel.app/',
          },
          {
            label: 'GitHub repository',
            href: 'https://github.com/Aastha5570/MoodMate.git',
          },
        ]}
        model={{
          type: 'laptop',
          alt: 'MoodMate mental health tracker dashboard displayed on a laptop',
          textures: [
            {
              srcSet: `${moodmateTexture} 1668w`,
              placeholder: moodmateTexture,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-2"
        alternate
        sectionRef={projectTwo}
        visible={visibleSections.includes(projectTwo.current)}
        index={2}
        title="Designing the future of education"
        description="A Flutter-based app designed to make learning accessible for students of all abilities."
        buttons={[
          {
            label: 'Download APK',
            href: 'https://drive.google.com/file/d/14EyWhuT8xooYpg_tK3obI7qWQ3YSqgC9/view?pli=1',
          },
          {
            label: 'GitHub repository',
            href: 'https://github.com/Aastha5570/EduAble-flutter.git',
          },
        ]}
        model={{
          type: 'screenshots',
          previews: [
            { src: eduablePreviewOne, alt: 'EduAble inclusive learning welcome screen' },
            { src: eduablePreviewTwo, alt: 'EduAble learning features overview' },
            { src: eduablePreviewThree, alt: 'EduAble activity selection screen' },
          ],
        }}
      />
      <ProjectSummary
        id="project-3"
        sectionRef={projectThree}
        visible={visibleSections.includes(projectThree.current)}
        index={3}
        title="Showtime — Bringing the Big Screen Experience Online."
        description="A BookMyShow-inspired movie booking app built with Java, Spring Boot, and Docker."
        buttons={[
          {
            label: 'GitHub repository',
            href: 'https://github.com/Aastha5570/showtime.git',
          },
        ]}
        model={{
          type: 'laptop',
          alt: 'Showtime movie booking website displayed on a laptop',
          textures: [
            {
              srcSet: `${showtimeTexture} 1680w`,
              placeholder: showtimeTexture,
            },
          ],
        }}
      />
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Footer />
    </div>
  );
};
