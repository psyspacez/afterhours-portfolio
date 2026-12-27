import Link from "next/link";
import { ApplicationForm } from "../components/application-form";
import { Arrow, Disclosure, HeroPhoto, Photo } from "../components/editorial";
import { EventList } from "../components/event-list";
import { Motion } from "../components/motion";
import { PostPreview } from "../components/post-preview";
import { posts } from "./blog/posts";

const navigation = [
  { href: "#club", label: "The club" },
  { href: "#membership", label: "Membership" },
  { href: "#events", label: "Events" },
];

const benefits = [
  { title: "A table worth returning to", text: "Small dinners with a rotating guest list give you time to go beyond introductions and get to know the people across the table." },
  { title: "People you can call", text: "Ask for a second opinion, find someone who has been through the same decision or make an introduction that helps a fellow member." },
  { title: "Space to think out loud", text: "Bring a question to a working session or spend a weekend away with a small group. Some ideas need room away from the office." },
];

const members = [
  { file: "maya", name: "Maya Sen", role: "Co-founder, Fieldwork Studio", alt: "Woman with dark curly hair in profile" },
  { file: "daniel", name: "Daniel Okafor", role: "Founder, Common Form", alt: "Man in a black shirt seated against a dark background" },
  { file: "leonie", name: "Léonie Martin", role: "Partner, Alder Ventures", alt: "Woman with short hair in warm window light" },
];

const questions = [
  { title: "Who is Afterhours for?", text: "Founders, operators and investors who want a small circle of peers to share ideas and spend time with. We welcome people from different industries and at different stages of building." },
  { title: "How do applications work?", text: "Start with a short introduction. In the proposed membership process, the club would follow up with a conversation about what you are building and what you hope to find here." },
  { title: "Do I need to live in London?", text: "Most gatherings take place in London. Members based elsewhere can join when they are in town and take part in offsites throughout the year." },
  { title: "What does the annual fee cover?", text: "The proposed annual fee includes the member directory, the London dinner series and small-group salons. Travel and accommodation for offsites are priced separately." },
  { title: "Is this a live members’ club?", text: "Afterhours is a portfolio concept. The programme, profiles and pricing are illustrative, and the application form is a demo." },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header gutter" id="top">
        <p className="masthead label">Private<br />Members’ club<br />for founders</p>
        <nav className="nav-links" aria-label="Main navigation">
          {navigation.map(({ href, label }) => <a className="text-link" key={href} href={href}>{label}</a>)}
          <Link className="text-link" href="/blog">Blog</Link>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <div className="opening">
          <section className="hero" aria-labelledby="hero-title">
            <h1 className="wordmark hero-wordmark" id="hero-title"><span className="wordmark-text">AFTERHOURS.</span></h1>
            <HeroPhoto />
          </section>
          <div className="hero-cta gutter">
            <p>A place for people who build.</p>
            <a className="button" href="#apply">Apply to join <Arrow /></a>
          </div>

          <section className="club gutter" id="club" aria-labelledby="club-title">
            <p className="section-label label">The Club</p>
            <h2 id="club-title">A private members’ club <span className="club-break">for founders, entrepreneurs</span>{" "}<span className="club-break">and company builders.</span></h2>
            <p className="club-copy">AFTERHOURS. brings together a curated community of builders to share perspective, open doors and create what’s next — in a setting designed for meaningful conversation, deep work and lasting relationships.</p>
          </section>
        </div>

        <section className="community gutter section-space" id="community" aria-labelledby="community-title">
          <p className="section-label label">Community</p>
          <div className="community-grid">
            <figure className="community-main">
              <Photo file="conversation" alt="Friends in conversation in a wood-panelled room" sizes="(max-width: 720px) 100vw, 57vw" />
              <figcaption className="caption">Between courses</figcaption>
            </figure>
            <div className="community-side">
              <h2 className="display" id="community-title">The people you stay late for.</h2>
              <p className="body-copy">The first dinner gives you a place to start. Come back often enough and you’ll find people you can ring with an unfinished idea, a difficult decision or good news.</p>
              <figure className="community-detail">
                <Photo file="table" alt="Glasses and shared dishes on a table lit by candles" sizes="(max-width: 720px) 63vw, 23vw" />
                <figcaption className="caption">From the table</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="membership gutter section-space" id="membership" aria-labelledby="membership-title">
          <div className="split-heading">
            <div>
              <p className="section-label label">Membership</p>
              <h2 className="display" id="membership-title">A small circle.<br />An open door.</h2>
              <a className="text-link action-link" href="#pricing">View membership pricing <Arrow /></a>
            </div>
            <div className="membership-list">
              {benefits.map(({ title, text }, index) => <Disclosure key={title} title={title} text={text} group="benefits" defaultOpen={index === 0} />)}
            </div>
          </div>
        </section>

        <section className="experiences" id="experiences" aria-labelledby="experiences-title">
          <div className="experience-intro gutter">
            <p className="section-label label">Experiences</p>
            <h2 className="display" id="experiences-title">Around the table.<br />Away from the desk.</h2>
          </div>
          <figure>
            <div data-parallax><Photo className="experience-photo" file="retreat" alt="Friends eating together at an outdoor table under string lights" sizes="100vw" /></div>
            <figcaption className="gutter experience-caption">
              <h3>Weekends away</h3>
              <p>Two days out of town, with room for a walk and a long dinner.</p>
            </figcaption>
          </figure>
          <figure>
            <div data-parallax><Photo className="experience-photo experience-salon" file="salon-evening" alt="Founders talking around a walnut table in a warmly lit room" sizes="100vw" /></div>
            <figcaption className="gutter experience-caption">
              <h3>Salons &amp; working sessions</h3>
              <p>A few people, an open question and a conversation that stays in the room.</p>
            </figcaption>
          </figure>
        </section>

        <section className="members gutter section-space" id="members" aria-labelledby="members-title">
          <p className="section-label label">Members</p>
          <div className="members-heading">
            <h2 className="display" id="members-title">Across the table.</h2>
            <p className="body-copy">A studio founder, an architect and an investor. Each brings a different way of looking at the same question.</p>
          </div>
          <p className="caption member-note">Fictional member profiles with illustrative portraits.</p>
          <div className="member-grid">
            {members.map(({ file, name, role, alt }) => (
              <figure className={`member member-${file}`} key={file}>
                <Photo file={file} alt={alt} sizes="(max-width: 720px) 85vw, 38vw" />
                <figcaption><h3>{name}</h3><p>{role}</p></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="events gutter section-space" id="events" aria-labelledby="events-title">
          <p className="section-label label">Events</p>
          <div className="events-heading">
            <h2 className="display" id="events-title">The calendar.</h2>
            <p className="caption">Illustrative programme / 2027</p>
          </div>
          <EventList />
        </section>

        <section className="pricing gutter section-space" id="pricing" aria-labelledby="pricing-title">
          <p className="section-label label">Membership pricing</p>
          <div className="pricing-grid">
            <h2 className="display" id="pricing-title">Annual membership</h2>
            <div>
              <p className="price"><strong>£1,200</strong><span> / year</span></p>
              <p className="body-copy">Includes the London dinner series, member salons and access to the member directory. Offsites are priced separately.</p>
              <a className="text-link action-link" href="#apply">Apply to join <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="journal-section gutter section-space" id="blog" aria-labelledby="journal-title">
          <div className="journal-heading">
            <h2 className="section-label label" id="journal-title">Blog</h2>
            <Link className="text-link" href="/blog">All articles <Arrow /></Link>
          </div>
          <PostPreview post={posts[0]} heading="h3" />
        </section>

        <section className="faq gutter section-space" id="faq" aria-labelledby="faq-title">
          <div className="split-heading">
            <div>
              <p className="section-label label">FAQ</p>
              <h2 className="display" id="faq-title">Good to know.</h2>
            </div>
            <div>
              {questions.map(({ title, text }) => <Disclosure key={title} title={title} text={text} group="faq" />)}
            </div>
          </div>
        </section>

        <section className="apply gutter section-space" id="apply" aria-labelledby="apply-title">
          <div className="split-heading">
            <div>
              <p className="section-label label">Apply</p>
              <h2 className="display" id="apply-title">Join us<br />at the table.</h2>
              <p className="body-copy">Tell us a little about yourself, what you’re building and what you’d like to find in the room.</p>
            </div>
            <ApplicationForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-grid gutter">
          <p className="masthead label">Private<br />Members’ club<br />for founders</p>
          <nav aria-label="Footer navigation" className="footer-links">
            {navigation.map(({ href, label }) => <a className="text-link" key={href} href={href}>{label}</a>)}
            <Link className="text-link" href="/blog">Blog</Link>
            <a className="text-link" href="#apply">Apply to join</a>
          </nav>
          <div className="footer-contact">
            <a className="text-link" href="mailto:hello@afterhours.example">hello@afterhours.example</a>
            <p>London, UK</p>
          </div>
          <a className="text-link back-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
        <p className="wordmark footer-wordmark"><span className="wordmark-text">AFTERHOURS.</span></p>
        <p className="footer-note gutter">AFTERHOURS. is a portfolio concept. Membership, events and contact details are illustrative.</p>
      </footer>
      <Motion />
    </>
  );
}
