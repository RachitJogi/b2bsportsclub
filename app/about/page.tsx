import CtaBanner from "@/components/ui/CtaBanner";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/home/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { getAboutContent } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import Image from "next/image";
import logoMark from "@/public/logo-mark.png";
import heroBanner from "@/public/turf-hero-banner.png";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "Learn about B2B Sports Club — a community of players running professional, high-energy cricket tournaments built on brotherhood.",
  path: "/about",
});

export default async function AboutPage() {
  const about = await getAboutContent();
  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__art" aria-hidden="true">
          <Image src={heroBanner} alt="" fill priority sizes="100vw" />
          <div className="about-hero__vignette" />
          <div className="about-hero__orb about-hero__orb--one" />
          <div className="about-hero__orb about-hero__orb--two" />
        </div>
        <div className="container about-hero__inner">
          <Reveal fx="zoom" className="about-hero__crest-wrap">
            <Image src={logoMark} alt="" className="about-hero__crest" priority />
          </Reveal>
          <Reveal fx="up" className="eyebrow about-hero__eyebrow">
            About B2B Sports Club
          </Reveal>
          <Reveal as="h1" fx="up" i={1} className="about-hero__title">
            {about.headline}
          </Reveal>
          <Reveal as="p" fx="up" i={2} className="about-hero__tagline">
            {about.tagline}
          </Reveal>
          <span className="about-hero__cue" aria-hidden="true"><i /></span>
        </div>
      </section>

      <section className="section about-intro" aria-label="About B2B Sports Club">
        <div className="about-ambient about-ambient--right" aria-hidden="true" />
        <div className="container about-intro__grid">
          {about.intro.map((p, i) => (
            <Reveal
              as="p"
              fx={i % 2 === 0 ? "left" : "right"}
              i={i}
              className={`about-copy about-intro__copy about-intro__copy--${i + 1}`}
              key={p}
            >
              {p}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section about-story" aria-labelledby="story-title">
        <div className="about-ambient about-ambient--left" aria-hidden="true" />
        <div className="container">
          <Reveal>
            <SectionHeading id="story-title" title={about.story.title} />
          </Reveal>
          <ol className="about-story__copy list-reset">
            {about.story.paragraphs.map((p, i) => (
              <Reveal
                as="li"
                fx={i % 2 === 0 ? "left" : "right"}
                i={i}
                className="about-story__step"
                key={p}
              >
                <span className="about-story__number">{String(i + 1).padStart(2, "0")}</span>
                <p className="about-copy">{p}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-leadership" aria-labelledby="leadership-title">
        <div className="about-ambient about-ambient--center" aria-hidden="true" />
        <div className="container about-leadership__layout">
          <div className="about-leadership__visual" aria-hidden="true">
            <span className="about-leadership__orbit about-leadership__orbit--outer" />
            <span className="about-leadership__orbit about-leadership__orbit--inner" />
            <span className="about-leadership__count">04</span>
            <span className="about-leadership__caption">ONE VISION</span>
          </div>
          <div className="about-leadership__content">
            <Reveal fx="right">
              <SectionHeading id="leadership-title" title={about.leadership.title} />
            </Reveal>
            <div className="about-leadership__copy">
              {about.leadership.paragraphs.map((p, i) => (
                <Reveal as="p" fx="right" i={i} className="about-copy" key={p}>
                  {p}
                </Reveal>
              ))}
            </div>
            <Reveal as="p" fx="up" className="about-leadership__closing gradient-text">
              {about.leadership.closing}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Our vision and mission">
        <div className="container grid grid--2 about-pillars">
          <Reveal as="article" fx="left" className="feature about-pillar about-pillar--vision">
            <span className="about-pillar__icon">
              <Icon name="target" />
            </span>
            <span className="eyebrow">Our vision</span>
            <p>{about.vision}</p>
          </Reveal>
          <Reveal as="article" fx="right" i={1} className="feature about-pillar about-pillar--mission">
            <span className="about-pillar__icon">
              <Icon name="zap" />
            </span>
            <span className="eyebrow">Our mission</span>
            <p>{about.mission}</p>
          </Reveal>
        </div>
      </section>

      <section className="section about-reasons" aria-labelledby="reasons-title">
        <div className="about-ambient about-ambient--right" aria-hidden="true" />
        <div className="container">
          <Reveal>
            <SectionHeading id="reasons-title" title={about.reasonsTitle} />
          </Reveal>
          <ul className="grid grid--3 list-reset">
            {about.reasons.map((reason, i) => (
              <Reveal
                as="li"
                fx="zoom"
                i={i % 3}
                className="feature about-reason"
                key={reason.text}
              >
                <span className="about-reason__index">{String(i + 1).padStart(2, "0")}</span>
                <div className="broadcast__icon">
                  <Icon name={reason.icon} />
                </div>
                <h3>{reason.text}</h3>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Reveal fx="zoom">
        <CtaBanner
          title={about.join.title}
          body={`${about.join.paragraphs[0]} ${about.join.closing}`}
          href="/contact"
          label="Connect with us"
        />
      </Reveal>
    </div>
  );
}
