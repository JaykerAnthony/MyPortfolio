import { ArrowUpRight, FileText, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <>
      <section id="contact" className="contact-band">
        <div className="container contact-grid">
          <h2>Start a conversation</h2>
          <p>
            I&apos;d like to hear what you&apos;re building. The first conversation is diagnosis, not a pitch: what is happening that makes this important now? I take freelance full stack work across React interfaces, Java APIs, payment systems, and production reliability. Based in Hyderabad, India, working remote.
          </p>
          <div className="contact-actions">
            <a href="mailto:joshuajayakaranthony@gmail.com">
              <Mail /> <span>Email me</span>
            </a>
            <a href="https://linkedin.com/in/joshuajayakaranthony" target="_blank" rel="noreferrer">
              <Linkedin /> <span>Connect on LinkedIn</span>
            </a>
            <a href="mailto:joshuajayakaranthony@gmail.com?subject=Portfolio%20inquiry">
              <ArrowUpRight /> <span>Contact me</span>
            </a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer">
              <FileText /> <span>Resume</span>
            </a>
          </div>
        </div>
      </section>
      <footer className="site-footer" data-cursor-light>
        <div className="container footer-row">
          <p>Joshua Anthony</p>
          <p>Full stack engineering with React, Java, and Spring Boot</p>
          <p>© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </>
  );
}
