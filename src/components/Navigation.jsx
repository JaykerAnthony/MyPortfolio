import { useEffect, useRef, useState } from 'react';
import { Copy, Linkedin, Mail, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const email = 'joshuajayakaranthony@gmail.com';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [brandText, setBrandText] = useState('JA');
  const [brandTyping, setBrandTyping] = useState(false);
  const typingTimer = useRef();
  const location = useLocation();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setEmailOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => () => window.clearInterval(typingTimer.current), []);

  const startBrandTyping = () => {
    const fullName = 'Joshua Jayakar Anthony';
    window.clearInterval(typingTimer.current);
    setBrandTyping(true);
    setBrandText('');
    let index = 0;
    typingTimer.current = window.setInterval(() => {
      index += 1;
      setBrandText(fullName.slice(0, index));
      if (index === fullName.length) window.clearInterval(typingTimer.current);
    }, 58);
  };

  const resetBrand = () => {
    window.clearInterval(typingTimer.current);
    let index = brandText.length;
    typingTimer.current = window.setInterval(() => {
      index -= 1;
      setBrandText(brandText.slice(0, Math.max(0, index)));
      if (index <= 0) {
        window.clearInterval(typingTimer.current);
        setBrandTyping(false);
        setBrandText('JA');
      }
    }, 42);
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <Link
          className={`brand-mark ${brandTyping ? 'is-typing' : ''}`}
          to="/#top"
          aria-label="Joshua Jayakar Anthony home"
          onMouseEnter={startBrandTyping}
          onMouseLeave={resetBrand}
          onFocus={startBrandTyping}
          onBlur={resetBrand}
        >
          <span className="brand-text">{brandText}</span>
          {brandTyping && <b className="type-cursor" aria-hidden="true">|</b>}
          <i />
        </Link>
        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          <Link to="/#work">Work</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
        <div className="nav-actions">
          <div className="email-control">
            <button className="icon-link" type="button" onClick={() => setEmailOpen((value) => !value)} aria-expanded={emailOpen} aria-label="Show email address">
              <Mail /><span>Email</span>
            </button>
            {emailOpen && (
              <div className="email-popover">
                <div><strong>Email</strong><button type="button" onClick={() => setEmailOpen(false)} aria-label="Close email"><X /></button></div>
                <p>{email}</p>
                <button className="copy-button" type="button" onClick={copyEmail}><Copy />{copied ? 'Copied' : 'Copy'}</button>
              </div>
            )}
          </div>
          <a className="icon-link" href="https://linkedin.com/in/joshuajayakaranthony" target="_blank" rel="noreferrer" aria-label="Open Joshua's LinkedIn">
            <Linkedin /><span>LinkedIn</span>
          </a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
