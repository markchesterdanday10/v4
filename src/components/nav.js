import React, { createRef, useState, useEffect, useRef } from 'react';
import { Link } from 'gatsby';
import PropTypes from 'prop-types';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import clsx from 'clsx';
import { navLinks } from '@config';
import { loaderDelay } from '@utils';
import { useScrollDirection, usePrefersReducedMotion } from '@hooks';
import { Menu } from '@components';
import { IconLogo, IconHex } from '@components/icons';

// Numbered by the `item` counter that the <nav> resets
const navLinkClass =
  "p-10 before:mr-5 before:text-right before:text-xxs before:text-accent before:content-['0'_counter(item)_'.']";

const Nav = ({ isHome }) => {
  const [isMounted, setIsMounted] = useState(!isHome);
  const scrollDirection = useScrollDirection({ initialDirection: 'down' });
  const [scrolledToTop, setScrolledToTop] = useState(true);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Track the scroll position whatever the motion preference: only the header's reaction to it
  // (shrinking, sliding away) is motion-safe, and the state must be right when that changes
  useEffect(() => {
    const handleScroll = () => {
      setScrolledToTop(window.pageYOffset < 50);
    };

    // The page can start scrolled (a reload or a link to a #section)
    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => {
      setIsMounted(true);
    }, 100);

    return () => clearTimeout(timeout);
  }, [prefersReducedMotion]);

  const timeout = isHome ? loaderDelay : 0;
  const fadeClass = isHome ? 'fade' : '';
  const fadeDownClass = isHome ? 'fadedown' : '';

  // Once scrolled, the header shrinks; scrolling down also slides it out of view
  const scrolled = (scrollDirection === 'up' || scrollDirection === 'down') && !scrolledToTop;
  const hidden = scrollDirection === 'down' && !scrolledToTop;

  // DOM refs for CSSTransition (React 19 removed findDOMNode)
  const logoRef = useRef(null);
  const navLinkRefs = useRef(navLinks.map(() => createRef()));
  const resumeRef = useRef(null);
  const menuRef = useRef(null);

  // On hover the logo lifts off the hexagon behind it
  const logoClass =
    'group relative z-1 size-42 text-accent hover:-translate-4 hover:outline-none focus:-translate-4 focus:outline-none';
  const logoContent = (
    <>
      <div className="absolute top-0 left-0 -z-1 group-hover:translate-x-4 group-hover:translate-y-3 group-focus:translate-x-4 group-focus:translate-y-3 motion-safe:transition-all">
        <IconHex />
      </div>
      <div className="relative z-1 [&_polygon]:fill-navy [&_svg]:fill-none [&_svg]:select-none motion-safe:[&_svg]:transition-all">
        <IconLogo />
      </div>
    </>
  );

  const Logo = (
    <div className="flex items-center justify-center" tabIndex="-1" ref={logoRef}>
      {isHome ? (
        <a href="/" aria-label="home" className={logoClass}>
          {logoContent}
        </a>
      ) : (
        <Link to="/" aria-label="home" className={logoClass}>
          {logoContent}
        </Link>
      )}
    </div>
  );

  const ResumeLink = (
    <a className="ml-15 btn-sm" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
      Resume
    </a>
  );

  const linksClass = 'flex items-center max-md:hidden';
  const linkListClass = 'm-0 flex list-none items-center justify-between p-0';
  const linkItemClass = 'relative mx-5 text-xs [counter-increment:item_1]';

  return (
    <header
      className={clsx(
        'pointer-events-auto! fixed top-0 z-11 flex h-(--nav-height) w-full items-center justify-between bg-charcoal/85 px-50 filter-none! backdrop-blur-[10px] transition-all select-auto! max-lg:px-40 max-md:px-25',
        scrolled &&
          'motion-safe:h-(--nav-scroll-height) motion-safe:shadow-[0_10px_30px_-10px_var(--color-navy-shadow)]',
        hidden && 'motion-safe:-translate-y-(--nav-scroll-height)',
      )}>
      <nav className="relative z-12 flex w-full items-center justify-between font-mono text-lightest-slate [counter-reset:item_0]">
        {prefersReducedMotion ? (
          <>
            {Logo}

            <div className={linksClass}>
              <ol className={linkListClass}>
                {navLinks &&
                  navLinks.map(({ url, name }, i) => (
                    <li key={i} className={linkItemClass}>
                      <Link to={url} className={navLinkClass}>
                        {name}
                      </Link>
                    </li>
                  ))}
              </ol>
              <div>{ResumeLink}</div>
            </div>

            <Menu />
          </>
        ) : (
          <>
            <TransitionGroup component={null}>
              {isMounted && (
                <CSSTransition nodeRef={logoRef} classNames={fadeClass} timeout={timeout}>
                  {Logo}
                </CSSTransition>
              )}
            </TransitionGroup>

            <div className={linksClass}>
              <ol className={linkListClass}>
                <TransitionGroup component={null}>
                  {isMounted &&
                    navLinks &&
                    navLinks.map(({ url, name }, i) => (
                      <CSSTransition
                        key={i}
                        nodeRef={navLinkRefs.current[i]}
                        classNames={fadeDownClass}
                        timeout={timeout}>
                        <li
                          key={i}
                          ref={navLinkRefs.current[i]}
                          className={linkItemClass}
                          style={{ transitionDelay: `${isHome ? i * 100 : 0}ms` }}>
                          <Link to={url} className={navLinkClass}>
                            {name}
                          </Link>
                        </li>
                      </CSSTransition>
                    ))}
                </TransitionGroup>
              </ol>

              <TransitionGroup component={null}>
                {isMounted && (
                  <CSSTransition nodeRef={resumeRef} classNames={fadeDownClass} timeout={timeout}>
                    <div
                      ref={resumeRef}
                      style={{ transitionDelay: `${isHome ? navLinks.length * 100 : 0}ms` }}>
                      {ResumeLink}
                    </div>
                  </CSSTransition>
                )}
              </TransitionGroup>
            </div>

            <TransitionGroup component={null}>
              {isMounted && (
                <CSSTransition nodeRef={menuRef} classNames={fadeClass} timeout={timeout}>
                  <Menu ref={menuRef} />
                </CSSTransition>
              )}
            </TransitionGroup>
          </>
        )}
      </nav>
    </header>
  );
};

Nav.propTypes = {
  isHome: PropTypes.bool,
};

export default Nav;
