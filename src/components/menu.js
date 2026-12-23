import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'gatsby';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import { navLinks } from '@config';
import { KEY_CODES } from '@utils';
import { useOnClickOutside } from '@hooks';

// `ref` is forwarded to the root element so Nav can animate it with CSSTransition
const Menu = ({ ref }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const buttonRef = useRef(null);
  const navRef = useRef(null);

  let menuFocusables;
  let firstFocusableEl;
  let lastFocusableEl;

  const setFocusables = () => {
    menuFocusables = [buttonRef.current, ...Array.from(navRef.current.querySelectorAll('a'))];
    firstFocusableEl = menuFocusables[0];
    lastFocusableEl = menuFocusables[menuFocusables.length - 1];
  };

  const handleBackwardTab = e => {
    if (document.activeElement === firstFocusableEl) {
      e.preventDefault();
      lastFocusableEl.focus();
    }
  };

  const handleForwardTab = e => {
    if (document.activeElement === lastFocusableEl) {
      e.preventDefault();
      firstFocusableEl.focus();
    }
  };

  const onKeyDown = e => {
    switch (e.key) {
      case KEY_CODES.ESCAPE:
      case KEY_CODES.ESCAPE_IE11: {
        setMenuOpen(false);
        break;
      }

      case KEY_CODES.TAB: {
        if (menuFocusables && menuFocusables.length === 1) {
          e.preventDefault();
          break;
        }
        if (e.shiftKey) {
          handleBackwardTab(e);
        } else {
          handleForwardTab(e);
        }
        break;
      }

      default: {
        break;
      }
    }
  };

  const onResize = e => {
    if (e.currentTarget.innerWidth > 768) {
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    setFocusables();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Blur the page behind the open menu and lock scrolling
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const wrapperRef = useRef();
  useOnClickOutside(wrapperRef, () => setMenuOpen(false));

  return (
    <div className="hidden max-md:block" ref={ref}>
      <div ref={wrapperRef}>
        <button
          onClick={toggleMenu}
          ref={buttonRef}
          aria-label="Menu"
          className="relative z-10 -mr-15 hidden items-center justify-center border-0 bg-transparent p-15 text-inherit normal-case transition-[opacity,filter] duration-150 ease-linear max-md:flex">
          <div className="relative inline-block h-24 w-(--hamburger-width)">
            {/* Three bars (the box and its ::before and ::after) that turn into an X */}
            <div
              className={clsx(
                'absolute top-1/2 right-0 h-2 w-(--hamburger-width) rounded bg-accent transition-transform duration-220',
                'before:absolute before:right-0 before:left-auto before:block before:h-2 before:rounded before:bg-accent',
                'after:absolute after:right-0 after:left-auto after:block after:h-2 after:rounded after:bg-accent',
                menuOpen
                  ? 'transform-[rotate(225deg)] delay-120 ease-[cubic-bezier(0.215,0.61,0.355,1)] before:top-0 before:w-full before:opacity-0 before:[transition:var(--ham-before-active)] after:bottom-0 after:w-full after:transform-[rotate(-90deg)] after:[transition:var(--ham-after-active)]'
                  : 'transform-[rotate(0deg)] ease-[cubic-bezier(0.55,0.055,0.675,0.19)] before:-top-10 before:w-[120%] before:opacity-100 before:[transition:var(--ham-before)] after:-bottom-10 after:w-[80%] after:transform-[rotate(0)] after:[transition:var(--ham-after)]',
              )}
            />
          </div>
        </button>

        <aside
          aria-hidden={!menuOpen}
          // Predates the migration: styled.aside used to hide this from jsx-a11y
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={menuOpen ? 1 : -1}
          className={clsx(
            'fixed top-0 right-0 bottom-0 z-9 hidden h-screen w-[min(75vw,400px)] items-center justify-center bg-light-navy px-10 py-50 shadow-[-10px_0px_30px_-15px_var(--color-navy-shadow)] outline-0 transition-all max-md:flex',
            menuOpen ? 'visible translate-x-0' : 'invisible translate-x-[100vw]',
          )}>
          <nav
            ref={navRef}
            className="flex w-full flex-col items-center justify-between text-center font-mono text-lightest-slate">
            {navLinks && (
              <ol className="m-0 w-full list-none p-0">
                {navLinks.map(({ url, name }, i) => (
                  <li
                    key={i}
                    className="relative mx-auto mb-20 text-[clamp(var(--text-sm),4vw,var(--text-lg))] [counter-increment:item_1] before:mb-5 before:block before:text-sm before:text-accent before:content-['0'_counter(item)_'.'] max-sm:mb-10">
                    <Link
                      to={url}
                      onClick={() => setMenuOpen(false)}
                      className="w-full px-20 pt-3 pb-20 focus-visible:outline-none">
                      {name}
                    </Link>
                  </li>
                ))}
              </ol>
            )}

            <a href="/resume.pdf" className="mx-auto mt-[10%] btn-lg w-max px-50 py-18">
              Resume
            </a>
          </nav>
        </aside>
      </div>
    </div>
  );
};

Menu.propTypes = {
  ref: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
};

export default Menu;
