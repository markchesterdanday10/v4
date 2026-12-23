import React, { createRef, useState, useEffect, useRef } from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import { CSSTransition } from 'react-transition-group';
import clsx from 'clsx';
import { srConfig } from '@config';
import { KEY_CODES } from '@utils';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const Jobs = () => {
  const data = useStaticQuery(graphql`
    query {
      jobs: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/jobs/" } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            frontmatter {
              title
              company
              location
              range
              url
            }
            html
          }
        }
      }
    }
  `);

  const jobsData = data.jobs.edges;

  const [activeTabId, setActiveTabId] = useState(0);
  const [tabFocus, setTabFocus] = useState(null);
  const tabs = useRef([]);
  const revealContainer = useRef(null);
  const panelRefs = useRef(jobsData.map(() => createRef()));
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, [prefersReducedMotion]);

  const focusTab = () => {
    if (tabs.current[tabFocus]) {
      tabs.current[tabFocus].focus();
      return;
    }
    // If we're at the end, go to the start
    if (tabFocus >= tabs.current.length) {
      setTabFocus(0);
    }
    // If we're at the start, move to the end
    if (tabFocus < 0) {
      setTabFocus(tabs.current.length - 1);
    }
  };

  // Only re-run the effect if tabFocus changes
  useEffect(() => focusTab(), [tabFocus]);

  // Focus on tabs when using up & down arrow keys
  const onKeyDown = e => {
    switch (e.key) {
      case KEY_CODES.ARROW_UP: {
        e.preventDefault();
        setTabFocus(tabFocus - 1);
        break;
      }

      case KEY_CODES.ARROW_DOWN: {
        e.preventDefault();
        setTabFocus(tabFocus + 1);
        break;
      }

      default: {
        break;
      }
    }
  };

  return (
    <section id="jobs" ref={revealContainer} className="max-w-700">
      <h2 className="numbered-heading">Where I’ve Worked</h2>

      {/* The min height keeps the section from jumping between tabs of different lengths */}
      <div className="flex max-sm:block min-[700px]:min-h-340">
        {/* On small screens the tabs become a horizontal strip that bleeds to the screen edges */}
        {/* Focus goes to the tabs, not the tablist (WAI-ARIA tabs pattern). The rule could not
            see this element while it was a styled.div. */}
        {/* eslint-disable-next-line jsx-a11y/interactive-supports-focus */}
        <div
          role="tablist"
          aria-label="Job tabs"
          onKeyDown={e => onKeyDown(e)}
          className="relative z-3 m-0 w-max list-none p-0 max-sm:mb-30 max-sm:-ml-50 max-sm:flex max-sm:w-[calc(100%+100px)] max-sm:overflow-x-auto max-sm:pl-50 max-xs:-ml-25 max-xs:w-[calc(100%+50px)] max-xs:pl-25">
          {jobsData &&
            jobsData.map(({ node }, i) => {
              const { company } = node.frontmatter;
              return (
                <button
                  key={i}
                  onClick={() => setActiveTabId(i)}
                  ref={el => (tabs.current[i] = el)}
                  id={`tab-${i}`}
                  role="tab"
                  tabIndex={activeTabId === i ? '0' : '-1'}
                  aria-selected={activeTabId === i ? true : false}
                  aria-controls={`panel-${i}`}
                  className={clsx(
                    'relative flex h-(--tab-height) w-full items-center border-l-2 border-lightest-navy bg-transparent px-20 pt-0 pb-2 text-left font-mono text-xs whitespace-nowrap no-underline transition-all hover:bg-light-navy hover:text-accent focus:bg-light-navy focus-visible:text-accent focus-visible:outline-0 max-md:px-15 max-sm:min-w-120 max-sm:justify-center max-sm:border-b-2 max-sm:border-l-0 max-sm:pb-0 max-sm:text-center',
                    activeTabId === i ? 'text-accent' : 'text-slate',
                  )}>
                  <span>{company}</span>
                </button>
              );
            })}

          {/* Marks the active tab: a vertical bar beside it, or a line under it on small screens */}
          <div
            style={{ '--active-tab': activeTabId }}
            className="absolute top-0 left-0 z-10 h-(--tab-height) w-2 translate-y-[calc(var(--active-tab)*var(--tab-height))] rounded bg-accent transition-transform delay-100 max-sm:top-auto max-sm:bottom-0 max-sm:ml-50 max-sm:h-2 max-sm:w-full max-sm:max-w-(--tab-width) max-sm:translate-x-[calc(var(--active-tab)*var(--tab-width))] max-sm:translate-y-0 max-xs:ml-25"
          />
        </div>

        <div className="relative ml-20 w-full max-sm:ml-0">
          {jobsData &&
            jobsData.map(({ node }, i) => {
              const { frontmatter, html } = node;
              const { title, url, company, range } = frontmatter;

              return (
                <CSSTransition
                  key={i}
                  nodeRef={panelRefs.current[i]}
                  in={activeTabId === i}
                  timeout={250}
                  classNames="fade">
                  <div
                    ref={panelRefs.current[i]}
                    id={`panel-${i}`}
                    role="tabpanel"
                    tabIndex={activeTabId === i ? '0' : '-1'}
                    aria-labelledby={`tab-${i}`}
                    aria-hidden={activeTabId !== i}
                    hidden={activeTabId !== i}
                    className="h-auto w-full px-5 py-10 [&_ul]:fancy-list">
                    <h3 className="mb-2 text-xxl leading-[1.3] font-medium">
                      <span>{title}</span>
                      <span className="text-accent">
                        &nbsp;@&nbsp;
                        <a href={url} className="inline-link">
                          {company}
                        </a>
                      </span>
                    </h3>

                    <p className="mb-25 font-mono text-xs text-light-slate">{range}</p>

                    <div dangerouslySetInnerHTML={{ __html: html }} />
                  </div>
                </CSSTransition>
              );
            })}
        </div>
      </div>
    </section>
  );
};

export default Jobs;
