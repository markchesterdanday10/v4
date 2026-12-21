import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { createTimeline, svg } from 'animejs';
import { IconLoader } from '@components/icons';

const Loader = ({ finishLoading }) => {
  const [isMounted, setIsMounted] = useState(false);

  const animate = () => {
    const loader = createTimeline({
      onComplete: () => finishLoading(),
    });

    loader
      // Draw the hexagon outline
      .add(svg.createDrawable('#logo path'), {
        delay: 300,
        duration: 1500,
        ease: 'inOutQuart',
        draw: ['0 0', '0 1'],
      })
      .add('#logo #B', {
        duration: 700,
        ease: 'inOutQuart',
        opacity: 1,
      })
      .add('#logo', {
        delay: 500,
        duration: 300,
        ease: 'inOutQuart',
        opacity: 0,
        scale: 0.1,
      })
      .add('.loader', {
        duration: 200,
        ease: 'inOutQuart',
        opacity: 0,
        zIndex: -1,
      });
  };

  // Lock scrolling while the loader is shown
  useEffect(() => {
    document.body.classList.add('loading');
    return () => document.body.classList.remove('loading');
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => setIsMounted(true), 10);
    animate();
    return () => clearTimeout(timeout);
  }, []);

  return (
    // `loader` is the animation target, not a style
    <div className="loader fixed inset-0 z-99 flex size-full items-center justify-center bg-dark-navy">
      {/* The "B" (#B) starts hidden and is faded in once the hexagon is drawn */}
      <div
        className={`w-max max-w-100 transition-all ${isMounted ? 'opacity-100' : 'opacity-0'} [&_#B]:opacity-0 [&_svg]:mx-auto [&_svg]:block [&_svg]:size-full [&_svg]:fill-none [&_svg]:select-none`}>
        <IconLoader />
      </div>
    </div>
  );
};

Loader.propTypes = {
  finishLoading: PropTypes.func.isRequired,
};

export default Loader;
