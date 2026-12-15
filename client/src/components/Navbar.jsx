import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

// The words that type themselves after his name
const ROLES = ["Prep Lead", "Paint Artist", "Roto Artist"];

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/works", label: "Works" },
  { to: "/credits", label: "Credits" },
  { to: "/about", label: "About" },
  { to: "/services", label: "What I do" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [typed, setTyped] = useState(ROLES[0]);
  const [hl, setHl] = useState({ left: 0, width: 0, show: false });

  const itemRefs = useRef([]);
  const { pathname } = useLocation();

  // Which link belongs to the page we are on (-1 = none, for example Contact)
  const activeIndex = LINKS.findIndex((l) =>
    l.to === "/" ? pathname === "/" : pathname.startsWith(l.to)
  );

  // Moves the highlight under a link
  const moveTo = (index) => {
    const el = itemRefs.current[index];
    if (index < 0 || !el) {
      setHl((h) => ({ ...h, show: false }));
      return;
    }
    setHl({ left: el.offsetLeft, width: el.offsetWidth, show: true });
  };

  // Put the highlight under the current page, and fix it when the window changes
  useLayoutEffect(() => {
    moveTo(activeIndex);
    const onResize = () => moveTo(activeIndex);
    window.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onResize);
    }
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex]);

  // The bar gets a little darker after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The typing effect
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let role = 0;
    let count = 0;
    let deleting = false;
    let timer;

    const step = () => {
      const word = ROLES[role];
      setTyped(word.slice(0, count));

      let delay = deleting ? 55 : 110;
      if (!deleting && count === word.length) {
        deleting = true;
        delay = 1400;
      } else if (deleting && count === 0) {
        deleting = false;
        role = (role + 1) % ROLES.length;
        delay = 300;
      } else {
        count += deleting ? -1 : 1;
      }
      timer = setTimeout(step, delay);
    };

    timer = setTimeout(step, 700);
    return () => clearTimeout(timer);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar-solid" : ""}`}>
      <div className="navbar-wrap">
        {/* The bar's background and the travelling colour edge */}
        <span className="navbar-edge" aria-hidden="true" />

        <div className="navbar-in">
          <div className="navbar-brand">
             <Link to="/" className="navbar-logo" onClick={closeMenu}>
              <span className="navbar-mono" aria-hidden="true">SK</span>
              Sai Satish Kumar
            </Link>
            <span className="navbar-type" aria-hidden="true">
              {typed}
            </span>
            <span className="navbar-live">
              <i /> Open to work
            </span>
          </div>

          <button
            className="navbar-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>

          <nav className={`navbar-links ${open ? "is-open" : ""}`}>
            <div className="nl-track" onMouseLeave={() => moveTo(activeIndex)}>
              <span
                className="nl-hl"
                aria-hidden="true"
                style={{
                  left: hl.left,
                  width: hl.width,
                  opacity: hl.show ? 1 : 0,
                }}
              />
              {LINKS.map((link, i) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  ref={(el) => (itemRefs.current[i] = el)}
                  onMouseEnter={() => moveTo(i)}
                  onFocus={() => moveTo(i)}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <NavLink to="/contact" className="navbar-cta" onClick={closeMenu}>
              Contact
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}