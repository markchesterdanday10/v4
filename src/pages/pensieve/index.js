import React from 'react';
import { graphql, Link } from 'gatsby';
import kebabCase from 'lodash/kebabCase';
import PropTypes from 'prop-types';
import { Layout, Seo } from '@components';
import { IconBookmark } from '@components/icons';

// A ⚡ emoji as the mouse cursor over the header link
const boltCursor = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='48' viewport='0 0 100 100' style='fill:black;font-size:24px;'><text y='50%'>⚡</text></svg>") 20 0, auto`;

const PensievePage = ({ location, data }) => {
  const posts = data.allMarkdownRemark.edges;

  return (
    <Layout location={location}>
      <main>
        <header className="mb-100 text-center">
          <h1 className="big-heading">Pensieve</h1>
          <p className="subtitle">
            <a
              href="https://www.wizardingworld.com/writing-by-jk-rowling/pensieve"
              style={{ '--bolt-cursor': boltCursor }}
              className="hover:cursor-(--bolt-cursor) focus:cursor-(--bolt-cursor)">
              a collection of memories
            </a>
          </p>
        </header>

        <ul className="relative mx-0 mt-50 mb-0 grid list-none grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-15 p-0 max-lg:grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
          {posts.length > 0 &&
            posts.map(({ node }, i) => {
              const { frontmatter } = node;
              const { title, description, slug, date, tags } = frontmatter;
              const formattedDate = new Date(date).toLocaleDateString('en-US', { timeZone: 'UTC' });

              return (
                // The card lifts when hovered or when a link in it is focused
                <li key={i} className="group cursor-(--cursor-default) transition-all">
                  <div className="relative flex h-full flex-col items-start justify-between rounded bg-light-navy px-28 py-32 card-shadow transition-all motion-safe:group-focus-within:-translate-y-7 motion-safe:group-hover:-translate-y-7">
                    <header className="w-full">
                      <div className="mb-30 -ml-5 flex items-center justify-between text-accent [&_svg]:size-40">
                        <IconBookmark />
                      </div>
                      <h5 className="mx-0 mt-0 mb-10 text-xxl text-lightest-slate">
                        {/* The ::before stretches the link over the whole card */}
                        <Link
                          to={slug}
                          className="static z-1 w-full before:absolute before:top-0 before:left-0 before:z-0 before:block before:size-full">
                          {title}
                        </Link>
                      </h5>
                      <p className="text-[17px] text-light-slate">{description}</p>
                    </header>

                    <footer className="mt-20 flex w-full items-center justify-between">
                      <span className="font-mono text-xxs text-light-slate uppercase">
                        {formattedDate}
                      </span>
                      <ul className="m-0 flex list-none flex-wrap items-end p-0">
                        {tags.map((tag, i) => (
                          <li
                            key={i}
                            className="font-mono text-xxs leading-[1.75] text-accent not-last-of-type:mr-15">
                            <Link
                              to={`/pensieve/tags/${kebabCase(tag)}/`}
                              className="inline-link z-1 w-full">
                              #{tag}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </footer>
                  </div>
                </li>
              );
            })}
        </ul>
      </main>
    </Layout>
  );
};

PensievePage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
};

export default PensievePage;

export const Head = ({ location }) => <Seo title="Pensieve" pathname={location.pathname} />;

export const pageQuery = graphql`
  {
    allMarkdownRemark(
      filter: {
        fileAbsolutePath: { regex: "/content/posts/" }
        frontmatter: { draft: { ne: true } }
      }
      sort: [{ frontmatter: { date: DESC } }, { frontmatter: { title: ASC } }]
    ) {
      edges {
        node {
          frontmatter {
            title
            description
            slug
            date
            tags
            draft
          }
          html
        }
      }
    }
  }
`;
