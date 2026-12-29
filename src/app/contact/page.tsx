import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { profile } from "@/lib/site-data";
import { SocialLinks } from "@/components/social-links";

export const metadata: Metadata = { title: "Contact", description: "Contact Manish Choudhary about SRE, DevOps and cloud engineering opportunities." };

export default function ContactPage() {
  return <main id="top" className="detail-page"><div className="shell"><PageHero eyebrow="PROFESSIONAL CONTACT" title={<>Reach out. Let&apos;s talk <span>reliability.</span></>} description="For professional opportunities, engineering discussions, SRE topics or collaboration, use the contact options below. You can also submit a technical query and prepare an email directly using Gmail." visual="contact" /></div>
    <section className="section shell section-spaced contact-layout">
      <div className="contact-aside"><span className="section-kicker">CONTACT DETAILS</span><h2>Let&apos;s connect <span>professionally.</span></h2><p>Choose the channel that works best for you. Use the enquiry form to prepare a Gmail message for project discussions, technical questions and professional opportunities.</p>
        <a className="contact-method" href={`mailto:${profile.email}`}><span className="contact-method-icon">@</span><span><small>EMAIL</small><strong>{profile.email}</strong></span><b>↗</b></a>
        <a className="contact-method" href={`tel:${profile.phoneLink}`}><span className="contact-method-icon">☎</span><span><small>PHONE</small><strong>{profile.phoneDisplay}</strong></span><b>↗</b></a>
        <a className="contact-method" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-method-icon">in</span><span><small>LINKEDIN</small><strong>Manish Choudhary</strong></span><b>↗</b></a>
        <a className="contact-method" href={profile.github} target="_blank" rel="noreferrer"><span className="contact-method-icon">GH</span><span><small>GITHUB</small><strong>github.com/manish746320</strong></span><b>↗</b></a>
        <div className="location-card"><span className="location-pin">⌖</span><div><small>LOCATION</small><strong>Pune, India</strong><a href="https://www.google.com/maps/search/?api=1&query=Pune%2C+India" target="_blank" rel="noreferrer">Open Pune in Google Maps ↗</a></div></div>
        <div className="resume-contact-card"><div><span className="section-kicker">PROFESSIONAL RESUME</span><strong>View experience and credentials.</strong></div><Link className="button button-primary" href="/resume">See my resume ↗</Link></div>
      </div>
      <ContactForm />
    </section>
    <section className="section shell section-spaced">
      <div className="section-heading-row">
        <div><span className="section-kicker">SOCIAL & DEVELOPER PROFILES</span><h2>Find me <span>online.</span></h2></div>
        <p>GitHub and LinkedIn are linked. The remaining profile buttons are placeholders; their URLs can be added when you share them.</p>
      </div>
      <SocialLinks variant="cards" />
    </section>
    <section className="section section-band"><div className="shell section-spaced blog-soon"><div><span className="section-kicker">ENGINEERING NOTES</span><h2>Technical writing <span>coming soon.</span></h2><p>A future space for SRE notes, monitoring walkthroughs, incident simulations and infrastructure lessons.</p></div><div className="blog-soon-mark">LOGS<span>→</span>LEARNINGS</div></div></section>
  </main>;
}
