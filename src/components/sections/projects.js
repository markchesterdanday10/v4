import React, { createRef, useState, useEffect, useRef } from 'react';
import { Link, useStaticQuery, graphql } from 'gatsby';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { Icon } from '@components/icons';
import { usePrefersReducedMotion } from '@hooks';

const Projects = () => {
  const data = useStaticQuery(graphql`
    query {
      projects: allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/content/projects/" }
          frontmatter: { showInProjects: { ne: false } }
        }
        sort: [{ frontmatter: { date: DESC } }, { frontmatter: { title: ASC } }]
      ) {
        edges {
          node {
            frontmatter {
              title
              tech
              github
              external
            }
            html
          }
        }
      }
    }
  `);

  const [showMore, setShowMore] = useState(false);
  const revealTitle = useRef(null);
  const revealArchiveLink = useRef(null);
  // One ref per project: used by ScrollReveal and as the CSSTransition nodeRef
  const revealProjects = useRef(data.projects.edges.map(() => createRef()));
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealTitle.current, srConfig());
    sr.reveal(revealArchiveLink.current, srConfig());
    revealProjects.current
      .filter(ref => ref.current)
      .forEach((ref, i) => sr.reveal(ref.current, srConfig(i * 100)));
  }, [prefersReducedMotion]);

  const GRID_LIMIT = 6;
  const projects = data.projects.edges.filter(({ node }) => node);
  const firstSix = projects.slice(0, GRID_LIMIT);
  const projectsToShow = showMore ? projects : firstSix;

  const projectInner = node => {
    const { frontmatter, html } = node;
    const { github, external, title, tech } = frontmatter;

    return (
      <div className="relative flex h-full flex-col items-start justify-between overflow-auto rounded bg-light-navy px-28 py-32 card-shadow transition-all motion-safe:group-focus-within:-translate-y-7 motion-safe:group-hover:-translate-y-7">
        <header>
          <div className="mb-35 flex items-center justify-between">
            <div className="text-accent [&_svg]:size-40">
              <Icon name="Folder" />
            </div>
            <div className="-mr-10 flex items-center text-light-slate">
              {github && (
                <a
                  href={github}
                  aria-label="GitHub Link"
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-1 flex items-center justify-center px-7 py-5 [&_svg]:size-20">
                  <Icon name="GitHub" />
                </a>
              )}
              {external && (
                <a
                  href={external}
                  aria-label="External Link"
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-1 flex items-center justify-center px-7 py-5 [&_svg]:-mt-4 [&_svg]:size-22">
                  <Icon name="External" />
                </a>
              )}
            </div>
          </div>

          <h3 className="mx-0 mt-0 mb-10 text-xxl text-lightest-slate">
            {/* The ::before stretches the link over the whole card */}
            <a
              href={external}
              target="_blank"
              rel="noreferrer"
              className="static z-1 before:absolute before:top-0 before:left-0 before:z-0 before:block before:size-full">
              {title}
            </a>
          </h3>

          <div
            className="text-[17px] text-light-slate [&_a]:inline-link [&_a]:z-1"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </header>

        <footer>
          {tech && (
            <ul className="mx-0 mt-20 mb-0 flex grow list-none flex-wrap items-end p-0">
              {tech.map((tech, i) => (
                <li key={i} className="font-mono text-xxs leading-[1.75] not-last-of-type:mr-15">
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </footer>
      </div>
    );
  };

  // The card lifts when hovered or when a link in it is focused
  const projectClass = 'group relative cursor-(--cursor-default) transition-all';

  return (
    <section className="flex flex-col items-center">
      <h2 ref={revealTitle} className="text-[clamp(24px,5vw,var(--text-heading))]">
        Other Noteworthy Projects
      </h2>

      <Link
        className="inline-link font-mono text-sm after:bottom-[0.1em]"
        to="/archive"
        ref={revealArchiveLink}>
        view the archive
      </Link>

      <ul className="relative mx-0 mt-50 mb-0 grid list-none grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-15 p-0 max-lg:grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
        {prefersReducedMotion ? (
          <>
            {projectsToShow &&
              projectsToShow.map(({ node }, i) => (
                <li key={i} className={projectClass}>
                  {projectInner(node)}
                </li>
              ))}
          </>
        ) : (
          <TransitionGroup component={null}>
            {projectsToShow &&
              projectsToShow.map(({ node }, i) => (
                <CSSTransition
                  key={i}
                  nodeRef={revealProjects.current[i]}
                  classNames="fadeup"
                  timeout={i >= GRID_LIMIT ? (i - GRID_LIMIT) * 300 : 300}
                  exit={false}>
                  <li
                    key={i}
                    ref={revealProjects.current[i]}
                    className={projectClass}
                    style={{
                      transitionDelay: `${i >= GRID_LIMIT ? (i - GRID_LIMIT) * 100 : 0}ms`,
                    }}>
                    {projectInner(node)}
                  </li>
                </CSSTransition>
              ))}
          </TransitionGroup>
        )}
      </ul>

      <button className="mx-auto mt-80 mb-0 btn" onClick={() => setShowMore(!showMore)}>
        Show {showMore ? 'Less' : 'More'}
      </button>
    </section>
  );
};

export default Projects;
