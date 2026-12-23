import React, { createRef, useState, useEffect, useRef } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, [prefersReducedMotion]);

  const one = (
    <h1 className="mb-30 ml-4 font-mono text-[clamp(var(--text-sm),5vw,var(--text-md))] font-normal text-accent max-xs:mb-20 max-xs:ml-2">
      Hi, my name is
    </h1>
  );
  const two = <h2 className="big-heading">Mark Chester Danday.</h2>;
  const three = (
    <h3 className="big-heading mt-5 leading-[0.9] text-slate">I build things for the web.</h3>
  );
  const four = (
    <>
      <p className="mt-20 mb-0 max-w-540">
        I’m a software engineer specializing in building (and occasionally designing) exceptional
        digital experiences. Currently, I’m focused on building accessible, human-centered products
        at{' '}
        <a href="https://upstatement.com/" target="_blank" rel="noreferrer">
          Upstatement
        </a>
        .
      </p>
    </>
  );
  const five = (
    <a
      className="mt-50 btn-lg"
      href="https://www.newline.co/courses/build-a-spotify-connected-app"
      target="_blank"
      rel="noreferrer">
      Check out my course!
    </a>
  );

  const items = [one, two, three, four, five];
  const itemRefs = useRef(items.map(() => createRef()));

  return (
    <section className="flex h-screen min-h-screen flex-col items-start justify-center p-0 short-screen:h-auto short-screen:pt-(--nav-height)">
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition
                key={i}
                nodeRef={itemRefs.current[i]}
                classNames="fadeup"
                timeout={loaderDelay}>
                <div ref={itemRefs.current[i]} style={{ transitionDelay: `${i + 1}00ms` }}>
                  {item}
                </div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </section>
  );
};

export default Hero;
