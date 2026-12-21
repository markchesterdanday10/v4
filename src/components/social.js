import React from 'react';
import PropTypes from 'prop-types';
import { socialMedia } from '@config';
import { Side } from '@components';
import { Icon } from '@components/icons';

const Social = ({ isHome }) => (
  <Side isHome={isHome} orientation="left">
    {/* The ::after line runs from the icons down to the bottom of the screen */}
    <ul className="m-0 flex list-none flex-col items-center p-0 after:mx-auto after:block after:h-90 after:w-1 after:bg-light-slate">
      {socialMedia &&
        socialMedia.map(({ url, name }, i) => (
          <li key={i} className="last-of-type:mb-20">
            <a
              href={url}
              aria-label={name}
              target="_blank"
              rel="noreferrer"
              className="p-10 hover:-translate-y-3 focus:-translate-y-3 [&_svg]:size-20">
              <Icon name={name} />
            </a>
          </li>
        ))}
    </ul>
  </Side>
);

Social.propTypes = {
  isHome: PropTypes.bool,
};

export default Social;
