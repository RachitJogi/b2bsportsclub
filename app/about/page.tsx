import CtaBanner from "@/components/ui/CtaBanner";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { getAboutContent } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "Learn about B2B Sports Club — a community of players running professional, high-energy cricket tournaments built on brotherhood.",
  path: "/about",
});

export default async function AboutPage() {
  const about = await getAboutContent();
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={about.headline}
        description={about.tagline}
      />

      <section className="section about-intro" aria-label="About B2B Sports Club">
        <div className="container about-intro__grid">
          {about.intro.map((p) => (
            <p className="about-copy" key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section about-story" aria-labelledby="story-title">
        <div className="container">
          <SectionHeading id="story-title" title={about.story.title} />
          <div className="about-story__copy">
            {about.story.paragraphs.map((p) => <p className="about-copy" key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section about-leadership" aria-labelledby="leadership-title">
        <div className="container">
          <SectionHeading id="leadership-title" title={about.leadership.title} />
          <div className="about-story__copy">
            {about.leadership.paragraphs.map((p) => <p className="about-copy" key={p}>{p}</p>)}
          </div>
          <p className="about-leadership__closing gradient-text">{about.leadership.closing}</p>
        </div>
      </section>

      <section className="section" aria-label="Our vision and mission">
        <div className="container grid grid--2 about-pillars">
          <article className="feature about-pillar">
            <span className="eyebrow">Our vision</span>
            <p>{about.vision}</p>
          </article>
          <article className="feature about-pillar">
            <span className="eyebrow">Our mission</span>
            <p>{about.mission}</p>
          </article>
        </div>
      </section>

      <section className="section about-reasons" aria-labelledby="reasons-title">
        <div className="container">
          <SectionHeading id="reasons-title" title={about.reasonsTitle} />
          <ul className="grid grid--3 list-reset">
            {about.reasons.map((reason) => (
              <li className="feature about-reason" key={reason.text}>
                <div className="broadcast__icon"><Icon name={reason.icon} /></div>
                <h3>{reason.text}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title={about.join.title}
        body={`${about.join.paragraphs[0]} ${about.join.closing}`}
        href="/contact"
        label="Connect with us"
      />
    </>
  );
}
