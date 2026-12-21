import React from 'react';
import { Link, graphql } from 'gatsby';
import kebabCase from 'lodash/kebabCase';
import PropTypes from 'prop-types';
import { Layout, Seo } from '@components';

const TagsPage = ({
  data: {
    allMarkdownRemark: { group },
  },
  location,
}) => (
  <Layout location={location}>
    <main className="max-w-1000">
      <span className="breadcrumb">
        <span className="arrow">&larr;</span>
        <Link to="/pensieve">All memories</Link>
      </span>

      <h1 className="mb-50">Tags</h1>
      <ul className="fancy-list text-light-slate">
        {group.map(tag => (
          <li key={tag.fieldValue} className="text-xxl">
            <Link
              to={`/pensieve/tags/${kebabCase(tag.fieldValue)}/`}
              className="inline-link text-light-slate">
              {tag.fieldValue}{' '}
              <span className="font-mono text-md text-slate">({tag.totalCount})</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  </Layout>
);

TagsPage.propTypes = {
  data: PropTypes.shape({
    allMarkdownRemark: PropTypes.shape({
      group: PropTypes.arrayOf(
        PropTypes.shape({
          fieldValue: PropTypes.string.isRequired,
          totalCount: PropTypes.number.isRequired,
        }).isRequired,
      ),
    }),
    site: PropTypes.shape({
      siteMetadata: PropTypes.shape({
        title: PropTypes.string.isRequired,
      }),
    }),
  }),
  location: PropTypes.object,
};

export default TagsPage;

export const Head = ({ location }) => <Seo title="Tags" pathname={location.pathname} />;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(limit: 2000, filter: { frontmatter: { draft: { ne: true } } }) {
      group(field: { frontmatter: { tags: SELECT } }) {
        fieldValue
        totalCount
      }
    }
  }
`;
