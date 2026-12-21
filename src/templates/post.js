import React from 'react';
import { graphql, Link } from 'gatsby';
import kebabCase from 'lodash/kebabCase';
import PropTypes from 'prop-types';
import { Layout, Seo } from '@components';

const PostTemplate = ({ data, location }) => {
  const { frontmatter, html } = data.markdownRemark;
  const { title, date, tags } = frontmatter;

  return (
    <Layout location={location}>
      <main className="max-w-1000">
        <span className="breadcrumb">
          <span className="arrow">&larr;</span>
          <Link to="/pensieve">All memories</Link>
        </span>

        <header className="mb-50">
          <h1 className="medium-heading">{title}</h1>
          <p className="subtitle">
            <time>
              {new Date(date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC',
              })}
            </time>
            <span>&nbsp;&mdash;&nbsp;</span>
            {tags &&
              tags.length > 0 &&
              tags.map((tag, i) => (
                <Link key={i} to={`/pensieve/tags/${kebabCase(tag)}/`} className="mr-10">
                  #{tag}
                </Link>
              ))}
          </p>
        </header>

        {/* The post body is Markdown HTML: style its elements through arbitrary variants.
            Code blocks (pre code) drop the inline-code background and padding. */}
        <div
          className="mb-100 [&_:is(h1,h2,h3,h4,h5,h6)]:m-[2em_0_1em] [&_a]:inline-link [&_code]:rounded [&_code]:bg-lightest-navy [&_code]:p-[0.2em_0.4em] [&_code]:text-sm [&_code]:text-lightest-slate [&_p]:mx-0 [&_p]:my-[1em] [&_p]:leading-normal [&_p]:text-light-slate [&_pre_code]:bg-transparent [&_pre_code]:p-0"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </main>
    </Layout>
  );
};

export default PostTemplate;

export const Head = ({ data, location }) => (
  <Seo title={data.markdownRemark.frontmatter.title} pathname={location.pathname} />
);

PostTemplate.propTypes = {
  data: PropTypes.object,
  location: PropTypes.object,
};

export const pageQuery = graphql`
  query ($slug: String!) {
    markdownRemark(frontmatter: { slug: { eq: $slug } }) {
      html
      frontmatter {
        title
        description
        date
        slug
        tags
      }
    }
  }
`;
