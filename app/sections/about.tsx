import type { SitePost } from "~/models/sitePost";
import { getAbout, getExperience } from "~/routes/apiMethods";
import { useState, useEffect } from "react";
import parse from "html-react-parser";

export function About() {

    const [aboutSection, setAbout] = useState<SitePost[]>([]);
    const [experenceSection, setExperience] = useState<SitePost[]>([]);

    //fetch the about
    useEffect(() => {
        getAbout()
            .then(setAbout)
            .catch(() => setAbout([]));
    }, []);

    //fetch the experience
    useEffect(() => {
        getExperience()
            .then(setExperience)
            .catch(() => setExperience([]));
    }, []);

    return (
        <section id="about" className="section">
            {aboutSection.map(({ id,
                postTitle,
                postContent,
                postExcerpt,
                menuOrder,
                headline }) => (
                <div className="hero" key={id} data-about-post-order={menuOrder}>
                    <h1>{postTitle}</h1>
                    <p className="headline">{headline}</p>
                    <div className="timeline">
                        <div className="card">
                            <div className="bio">
                                {parse(postContent)}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            <h2 className="section-title">Experience</h2>
            {experenceSection.map(({ id,
                postTitle,
                postContent,
                postExcerpt,
                menuOrder,
                headline }) => (
                <div className="timeline" key={id} data-exp-post-order={menuOrder}>
                    <div className="card">
                        <div className="card-header">
                            <h3>{postTitle}</h3>
                        </div>
                        <div>
                            {parse(postContent)}
                        </div>
                    </div>
                </div>
            ))}
        </section>);
}

