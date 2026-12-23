import React, { useEffect, useRef } from 'react';
import { srConfig, email } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const Contact = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, [prefersReducedMotion]);

  return (
    <section
      id="contact"
      ref={revealContainer}
      className="mb-100 max-w-600 text-center max-md:mb-50">
      {/* Keeps the section number, but sits centered on its own line without the rule.
          [&::before]: rather than before:, which would reset the number's `content` */}
      <h2 className="numbered-heading mb-20 block overline-text after:hidden [&::before]:bottom-0 [&::before]:text-sm">
        What’s Next?
      </h2>

      <h2 className="text-[clamp(40px,5vw,60px)]">Get In Touch</h2>

      <p>
        Although I’m not currently looking for any new opportunities, my inbox is always open.
        Whether you have a question or just want to say hi, I’ll try my best to get back to you!
      </p>

      <a className="mt-50 btn-lg" href={`mailto:${email}`}>
        Say Hello
      </a>
    </section>
  );
};

export default Contact;
