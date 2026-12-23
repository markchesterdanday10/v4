import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Icon } from '@components/icons';
import { socialMedia } from '@config';

const Footer = () => {
  const [githubInfo, setGitHubInfo] = useState({
    stars: null,
    forks: null,
  });

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      return;
    }
    fetch('https://api.github.com/repos/bchiang7/v4')
      .then(response => response.json())
      .then(json => {
        const { stargazers_count, forks_count } = json;
        setGitHubInfo({
          stars: stargazers_count,
          forks: forks_count,
        });
      })
      .catch(e => console.error(e));
  }, []);

  return (
    <footer className="flex min-h-70 flex-col items-center justify-center p-15 text-center">
      {/* On wider screens the side rails show these links */}
      <div className="mx-auto mb-10 hidden w-full max-w-270 text-light-slate max-md:block">
        <ul className="m-0 flex list-none items-center justify-between p-0">
          {socialMedia &&
            socialMedia.map(({ name, url }, i) => (
              <li key={i}>
                <a href={url} aria-label={name} className="p-10 [&_svg]:size-20">
                  <Icon name={name} />
                </a>
              </li>
            ))}
        </ul>
      </div>

      <div className="font-mono text-xxs leading-none text-light-slate">
        <p className="m-0 p-10">Built by Mark Chester Danday</p>
        {/* Credit to the original design, as its author asks of forks: keep it */}
        <a href="https://github.com/bchiang7/v4" className="p-10">
          <div>Designed by Brittany Chiang</div>

          {githubInfo.stars && githubInfo.forks && (
            <div className="mt-10 [&_svg]:mr-5 [&_svg]:inline-block [&_svg]:size-14">
              <span className="mx-7 inline-flex items-center">
                <Icon name="Star" />
                <span>{githubInfo.stars.toLocaleString()}</span>
              </span>
              <span className="mx-7 inline-flex items-center">
                <Icon name="Fork" />
                <span>{githubInfo.forks.toLocaleString()}</span>
              </span>
            </div>
          )}
        </a>
        {/* The cursor pack's licence asks for a clear credit linking to the author: keep it */}
        <a href="https://www.deviantart.com/jepricreations" className="block p-10">
          Cursors by Jepri Creations
        </a>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  githubInfo: PropTypes.object,
};

export default Footer;
