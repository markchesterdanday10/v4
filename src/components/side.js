import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const Side = ({ children, isHome, orientation }) => {
  const [isMounted, setIsMounted] = useState(!isHome);
  const prefersReducedMotion = usePrefersReducedMotion();
  const childrenRef = useRef(null);

  useEffect(() => {
    if (!isHome || prefersReducedMotion) {
      return;
    }
    const timeout = setTimeout(() => setIsMounted(true), loaderDelay);
    return () => clearTimeout(timeout);
  }, [isHome, prefersReducedMotion]);

  const position = orientation === 'left' ? 'left-40 max-lg:left-20' : 'right-40 max-lg:right-20';

  return (
    <div className={`fixed bottom-0 z-10 w-40 text-light-slate max-md:hidden ${position}`}>
      {prefersReducedMotion ? (
        <>{children}</>
      ) : (
        <TransitionGroup component={null}>
          {isMounted && (
            <CSSTransition
              nodeRef={childrenRef}
              classNames={isHome ? 'fade' : ''}
              timeout={isHome ? loaderDelay : 0}>
              <div ref={childrenRef}>{children}</div>
            </CSSTransition>
          )}
        </TransitionGroup>
      )}
    </div>
  );
};

Side.propTypes = {
  children: PropTypes.node.isRequired,
  isHome: PropTypes.bool,
  orientation: PropTypes.string,
};

export default Side;
