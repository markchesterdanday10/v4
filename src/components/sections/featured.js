import React, { useEffect, useRef } from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import clsx from 'clsx';
import sr from '@utils/sr';
import { srConfig } from '@config';
import { Icon } from '@components/icons';
import { usePrefersReducedMotion } from '@hooks';

const Featured = () => {
  const data = useStaticQuery(graphql`
    {
      featured: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/featured/" } }
        sort: { frontmatter: { date: ASC } }
      ) {
        edges {
          node {
            frontmatter {
              title
              cover {
                childImageSharp {
                  gatsbyImageData(width: 700, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
                }
              }
              tech
              github
              external
              cta
            }
            html
          }
        }
      }
    }
  `);

  const featuredProjects = data.featured.edges.filter(({ node }) => node);
  const revealTitle = useRef(null);
  const revealProjects = useRef([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealTitle.current, srConfig());
    revealProjects.current.forEach((ref, i) => sr.reveal(ref, srConfig(i * 100)));
  }, [prefersReducedMotion]);

  return (
    <section id="projects">
      <h2 className="numbered-heading" ref={revealTitle}>
        Some Things I’ve Built
      </h2>

      <ul className="m-0 list-none p-0">
        {featuredProjects &&
          featuredProjects.map(({ node }, i) => {
            const { frontmatter, html } = node;
            const { external, title, tech, github, cover, cta } = frontmatter;
            const image = getImage(cover);
            // Projects alternate sides: the 1st, 3rd, ... have their text on the right
            const isOdd = i % 2 === 0;

            return (
              <li
                key={i}
                ref={el => (revealProjects.current[i] = el)}
                className="relative grid grid-cols-12 items-center gap-10 not-last-of-type:mb-100 max-md:card-shadow max-md:not-last-of-type:mb-70 max-xs:not-last-of-type:mb-30">
                {/* On small screens the text sits on top of the faded image */}
                <div
                  className={clsx(
                    'relative row-[1/-1] max-md:z-5 max-md:col-[1/-1] max-md:flex max-md:h-full max-md:flex-col max-md:justify-center max-md:p-[40px_40px_30px]',
                    isOdd
                      ? 'col-[7/-1] text-right max-lg:col-[5/-1] max-md:text-left max-xs:p-[25px_25px_20px]'
                      : 'col-[1/7] max-lg:col-[1/9] max-xs:p-[30px_25px_20px]',
                  )}>
                  <div>
                    <p className="mx-0 my-10 font-mono text-xs font-normal text-accent">
                      Featured Project
                    </p>

                    <h3 className="text-[clamp(24px,5vw,28px)] text-lightest-slate max-md:text-white md:mx-0 md:mt-0 md:mb-20">
                      {/* On small screens the ::before stretches the link over the whole card */}
                      <a
                        href={external}
                        className="relative z-1 max-md:static max-md:before:absolute max-md:before:top-0 max-md:before:left-0 max-md:before:z-0 max-md:before:block max-md:before:size-full">
                        {title}
                      </a>
                    </h3>

                    <div
                      className="relative z-2 rounded bg-light-navy p-25 text-lg text-light-slate card-shadow max-md:bg-transparent max-md:px-0 max-md:py-20 max-md:shadow-none max-md:hover:shadow-none [&_a]:inline-link [&_a]:z-1 [&_strong]:font-normal [&_strong]:text-white"
                      dangerouslySetInnerHTML={{ __html: html }}
                    />

                    {tech?.length > 0 && (
                      <ul
                        className={clsx(
                          'relative z-2 mx-0 mt-25 mb-10 flex list-none flex-wrap p-0 max-md:my-10',
                          isOdd && 'justify-end max-md:justify-start',
                        )}>
                        {tech.map((tech, i) => (
                          <li
                            key={i}
                            className={clsx(
                              'mt-0 mb-5 font-mono text-xs whitespace-nowrap text-light-slate max-md:mr-10 max-md:ml-0 max-md:text-lightest-slate',
                              isOdd ? 'mr-0 ml-20' : 'mr-20 ml-0',
                            )}>
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div
                      className={clsx(
                        'relative mt-10 flex items-center text-lightest-slate',
                        isOdd
                          ? '-mr-10 ml-0 justify-end max-md:mr-0 max-md:-ml-10 max-md:justify-start'
                          : '-ml-10',
                      )}>
                      {cta && (
                        <a
                          href={cta}
                          aria-label="Course Link"
                          className="relative z-1 m-10 btn-sm flex items-center justify-center">
                          Learn More
                        </a>
                      )}
                      {github && (
                        <a
                          href={github}
                          aria-label="GitHub Link"
                          className="relative z-1 flex items-center justify-center p-10 [&_svg]:size-20">
                          <Icon name="GitHub" />
                        </a>
                      )}
                      {external && !cta && (
                        <a
                          href={external}
                          aria-label="External Link"
                          className="relative z-1 flex items-center justify-center p-10 [&_svg]:-mt-4 [&_svg]:size-22">
                          <Icon name="External" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* A accent-tinted, grayscale screenshot that gets its color back on hover */}
                <div
                  className={clsx(
                    'relative z-1 row-[1/-1] card-shadow max-md:col-[1/-1] max-md:h-full max-md:opacity-25',
                    isOdd ? 'col-[1/8]' : 'col-[6/-1]',
                  )}>
                  <a
                    href={external ? external : github ? github : '#'}
                    className="group relative z-1 size-full rounded bg-accent align-middle before:absolute before:inset-0 before:z-3 before:size-full before:bg-navy before:mix-blend-screen before:transition-all hover:bg-transparent hover:outline-0 hover:before:bg-transparent hover:before:filter-none focus:bg-transparent focus:outline-0 focus:before:bg-transparent focus:before:filter-none">
                    <GatsbyImage
                      image={image}
                      alt={title}
                      className="rounded mix-blend-multiply brightness-90 grayscale group-hover:bg-transparent group-hover:filter-none group-focus:bg-transparent group-focus:filter-none max-md:h-full max-md:w-auto max-md:object-cover max-md:brightness-50"
                    />
                  </a>
                </div>
              </li>
            );
          })}
      </ul>
    </section>
  );
};

export default Featured;
