import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'gatsby';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import PropTypes from 'prop-types';
import { navDelay } from '@utils';
import { Layout, Seo } from '@components';
import { usePrefersReducedMotion } from '@hooks';

const NotFoundPage = ({ location }) => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const contentRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, [prefersReducedMotion]);

  const content = (
    <main className="flex flex-col items-center justify-center py-0" ref={contentRef}>
      <h1 className="font-mono text-[clamp(100px,25vw,200px)] leading-none text-accent">404</h1>
      <h2 className="text-[clamp(30px,5vw,50px)] font-normal">Page Not Found</h2>
      <Link to="/" className="mt-40 btn-lg">
        Go Home
      </Link>
    </main>
  );

  return (
    <Layout location={location}>
      {prefersReducedMotion ? (
        <>{content}</>
      ) : (
        <TransitionGroup component={null}>
          {isMounted && (
            <CSSTransition nodeRef={contentRef} timeout={500} classNames="fadeup">
              {content}
            </CSSTransition>
          )}
        </TransitionGroup>
      )}
    </Layout>
  );
};

NotFoundPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default NotFoundPage;

export const Head = ({ location }) => <Seo title="Page Not Found" pathname={location.pathname} />;
