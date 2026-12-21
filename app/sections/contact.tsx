import type { SocialLink } from "~/models/socialLink";
import { getAllLinks } from "~/routes/apiMethods";
import { useState, useEffect } from "react";


export function Contact() {

  const [links, setLinks] = useState<SocialLink[]>([]);

  useEffect(() => {
    getAllLinks()
      .then(setLinks)
      .catch(() => setLinks([]));
  }, []);

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>
      <div className="contact-info">
        <p>
          Feel free to connect with me on social platforms for opportunities,
          collaborations, or a chat about shared hobbies.
        </p>
        <div className="social-links">
          {links.map(({ linkId, linkTitle, url }) => (
            <a href={url} target="_blank" rel="noopener noreferrer" key={linkId}>{linkTitle}</a>
          ))}
        </div>
      </div>
    </section>
  );
}