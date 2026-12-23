import React, { useRef, useEffect } from 'react';
import { graphql } from 'gatsby';
import PropTypes from 'prop-types';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { Layout, Seo } from '@components';
import { Icon } from '@components/icons';
import { usePrefersReducedMotion } from '@hooks';

const ArchivePage = ({ location, data }) => {
  const projects = data.allMarkdownRemark.edges;
  const revealTitle = useRef(null);
  const revealTable = useRef(null);
  const revealProjects = useRef([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealTitle.current, srConfig());
    sr.reveal(revealTable.current, srConfig(200, 0));
    revealProjects.current.forEach((ref, i) => sr.reveal(ref, srConfig(i * 10)));
  }, [prefersReducedMotion]);

  // Every cell: the outer ones get extra padding to line up with the page edge
  const cellClass = 'p-10 text-left first:pl-20 last:pr-20 max-md:first:pl-10 max-md:last:pr-10';
  // Body cells: the row's hover background gets rounded ends
  const tdClass = `${cellClass} first:rounded-l last:rounded-r`;

  return (
    <Layout location={location}>
      <main>
        <header ref={revealTitle}>
          <h1 className="big-heading">Archive</h1>
          <p className="subtitle">A big list of things I’ve worked on</p>
        </header>

        <div ref={revealTable} className="-mx-20 my-100 max-md:-mx-10 max-md:my-50">
          <table className="w-full border-collapse">
            <thead>
              <tr className="cursor-(--cursor-default)">
                <th className={cellClass}>Year</th>
                <th className={cellClass}>Title</th>
                <th className={`${cellClass} max-md:hidden`}>Made at</th>
                <th className={`${cellClass} max-md:hidden`}>Built with</th>
                <th className={cellClass}>Link</th>
              </tr>
            </thead>
            <tbody>
              {projects.length > 0 &&
                projects.map(({ node }, i) => {
                  const { date, github, external, ios, android, title, tech, company } =
                    node.frontmatter;
                  return (
                    <tr
                      key={i}
                      ref={el => (revealProjects.current[i] = el)}
                      className="cursor-(--cursor-default) hover:bg-light-navy focus:bg-light-navy">
                      <td className={`${tdClass} pr-20 overline-text max-md:pr-10 max-md:text-sm`}>
                        {`${new Date(date).getUTCFullYear()}`}
                      </td>

                      <td
                        className={`${tdClass} pt-15 pr-20 text-xl leading-[1.25] font-semibold text-lightest-slate`}>
                        {title}
                      </td>

                      <td className={`${tdClass} text-lg whitespace-nowrap max-md:hidden`}>
                        {company ? <span>{company}</span> : <span>—</span>}
                      </td>

                      <td
                        className={`${tdClass} font-mono text-xxs leading-[1.5] max-md:hidden [&_span]:inline-block`}>
                        {tech?.length > 0 &&
                          tech.map((item, i) => (
                            <span key={i}>
                              {item}
                              {''}
                              {i !== tech.length - 1 && <span className="mx-5">&middot;</span>}
                            </span>
                          ))}
                      </td>

                      <td className={`${tdClass} min-w-100 [&_svg]:size-20`}>
                        <div className="flex items-center [&_a]:flex [&_a]:shrink-0 [&_a]:items-center [&_a]:justify-center [&_a+a]:ml-10">
                          {external && (
                            <a href={external} aria-label="External Link">
                              <Icon name="External" />
                            </a>
                          )}
                          {github && (
                            <a href={github} aria-label="GitHub Link">
                              <Icon name="GitHub" />
                            </a>
                          )}
                          {ios && (
                            <a href={ios} aria-label="Apple App Store Link">
                              <Icon name="AppStore" />
                            </a>
                          )}
                          {android && (
                            <a href={android} aria-label="Google Play Store Link">
                              <Icon name="PlayStore" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </main>
    </Layout>
  );
};
ArchivePage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
};

export default ArchivePage;

export const Head = ({ location }) => <Seo title="Archive" pathname={location.pathname} />;

export const pageQuery = graphql`
  {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/content/projects/" } }
      sort: [{ frontmatter: { date: DESC } }, { frontmatter: { title: ASC } }]
    ) {
      edges {
        node {
          frontmatter {
            date
            title
            tech
            github
            external
            ios
            android
            company
          }
          html
        }
      }
    }
  }
`;
