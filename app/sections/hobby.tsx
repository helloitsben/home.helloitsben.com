import type { SitePost } from "~/models/sitePost";
import { getHobby } from "~/routes/apiMethods";
import { useState, useEffect } from "react";
import parse from "html-react-parser";

export function Hobby() {
  const [hobbySection, setHobby] = useState<SitePost[]>([]);

  useEffect(() => {
    getHobby()
      .then(setHobby)
      .catch(() => setHobby([]));
  }, []);

  return (
    <section id="hobbies" className="section">
      <h2 className="section-title">Hobbies & Interests</h2>
      <div className="timeline">

        {hobbySection.map(({ id,
          postTitle,
          postContent,
          postExcerpt,
          menuOrder,
          headline }) => (
          <div className="card hobby-card" key={id} data-hobby-post-order={menuOrder}>
            <h3>{postTitle}</h3>
            <p>{parse(postContent)}</p>
          </div>

        ))}

      </div>
    </section>);
}