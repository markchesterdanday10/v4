import React from 'react';
import PropTypes from 'prop-types';
import { Layout, Seo, Hero, About, Jobs, Featured, Projects, Contact } from '@components';

const IndexPage = ({ location }) => (
  <Layout location={location}>
    {/* Sections set their own vertical spacing; the counter numbers their headings */}
    <main className="py-0 [counter-reset:section]">
      <Hero />
      <About />
      <Jobs />
      <Featured />
      <Projects />
      <Contact />
    </main>
  </Layout>
);

IndexPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default IndexPage;

export const Head = ({ location }) => <Seo pathname={location.pathname} />;
