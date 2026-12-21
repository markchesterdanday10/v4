import React from 'react';
import PropTypes from 'prop-types';
import { email } from '@config';
import { Side } from '@components';

const Email = ({ isHome }) => (
  <Side isHome={isHome} orientation="right">
    {/* The ::after line runs from the address down to the bottom of the screen */}
    <div className="relative flex flex-col items-center after:mx-auto after:block after:h-90 after:w-1 after:bg-light-slate">
      {/* Physical margins: mx-/my- are logical and would swap axes in vertical writing mode */}
      <a
        href={`mailto:${email}`}
        className="m-[20px_auto] p-10 font-mono text-xxs leading-18 tracking-widest [writing-mode:vertical-rl] hover:-translate-y-3 focus:-translate-y-3">
        {email}
      </a>
    </div>
  </Side>
);

Email.propTypes = {
  isHome: PropTypes.bool,
};

export default Email;
