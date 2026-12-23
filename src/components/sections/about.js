import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, [prefersReducedMotion]);

  const skills = ['JavaScript (ES6+)', 'TypeScript', 'React', 'Eleventy', 'Node.js', 'WordPress'];

  return (
    <section id="about" ref={revealContainer} className="max-w-900">
      <h2 className="numbered-heading">About Me</h2>

      <div className="grid grid-cols-[3fr_2fr] gap-50 max-md:block">
        <div>
          <div>
            <p>
              Hello! My name is Mark and I enjoy creating things that live on the internet. My
              interest in web development started back in 2012 when I decided to try editing custom
              Tumblr themes — turns out hacking together a custom reblog button taught me a lot
              about HTML &amp; CSS!
            </p>

            <p>
              Fast-forward to today, and I’ve had the privilege of working at{' '}
              <a href="https://us.mullenlowe.com/">an advertising agency</a>,{' '}
              <a href="https://starry.com/">a start-up</a>,{' '}
              <a href="https://www.apple.com/">a huge corporation</a>, and{' '}
              <a href="https://scout.camd.northeastern.edu/">a student-led design studio</a>. My
              main focus these days is building accessible, inclusive products and digital
              experiences at <a href="https://upstatement.com/">Upstatement</a> for a variety of
              clients.
            </p>

            <p>
              I also recently{' '}
              <a href="https://www.newline.co/courses/build-a-spotify-connected-app">
                launched a course
              </a>{' '}
              that covers everything you need to build a web app with the Spotify API using Node
              &amp; React.
            </p>

            <p>Here are a few technologies I’ve been working with recently:</p>
          </div>

          <ul className="mx-0 mt-20 mb-0 grid list-none grid-cols-[repeat(2,minmax(140px,200px))] gap-x-10 gap-y-0 overflow-hidden p-0">
            {skills &&
              skills.map((skill, i) => (
                <li
                  key={i}
                  className="relative mb-10 pl-20 font-mono text-xs before:absolute before:left-0 before:text-sm before:leading-12 before:text-accent before:content-['▹']">
                  {skill}
                </li>
              ))}
          </ul>
        </div>

        <div className="relative max-w-300 max-md:mx-auto max-md:mt-50 max-md:mb-0 max-md:w-[70%]">
          {/* A accent-tinted, grayscale photo in a frame that it lifts off on hover */}
          <div className="group relative block w-full rounded bg-accent card-shadow before:absolute before:top-0 before:left-0 before:block before:size-full before:rounded before:bg-navy before:mix-blend-screen before:transition-all after:absolute after:top-14 after:left-14 after:-z-1 after:block after:size-full after:rounded after:border-2 after:border-accent after:transition-all hover:-translate-4 hover:outline-0 hover:after:translate-8 focus:-translate-4 focus:outline-0 focus:after:translate-8">
            <StaticImage
              className="relative rounded mix-blend-multiply grayscale transition-all group-hover:mix-blend-normal group-hover:filter-none group-focus:mix-blend-normal group-focus:filter-none"
              src="../../images/me.jpg"
              width={500}
              quality={95}
              formats={['AUTO', 'WEBP', 'AVIF']}
              alt="Headshot"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
