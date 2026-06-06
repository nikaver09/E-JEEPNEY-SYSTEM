import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bus, Zap } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home', num: '01' },
  { label: 'Book Ride', href: '#book', num: '02' },
  { label: 'Track', href: '#track', num: '03' },
  { label: 'Routes', href: '#routes', num: '04' },
  { label: 'About', href: '#about', num: '05' },
]

/* ─── Animated Hamburger / X ─── */
function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div style={{ width: 28, height: 20, position: 'relative', cursor: 'pointer' }}>
      {/* Top bar */}
      <motion.span
        animate={open
          ? { rotate: 45, y: 9, width: '100%' }
          : { rotate: 0, y: 0, width: '100%' }}
        transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
        style={{
          display: 'block',
          position: 'absolute',
          top: 0, left: 0,
          height: 2.5,
          background: '#e8f0e8',
          borderRadius: 2,
          transformOrigin: 'center',
        }}
      />
      {/* Middle bar */}
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        style={{
          display: 'block',
          position: 'absolute',
          top: '50%',
          left: 0,
          transform: 'translateY(-50%)',
          height: 2.5,
          width: '75%',
          background: '#7bc47a',
          borderRadius: 2,
          transformOrigin: 'left center',
        }}
      />
      {/* Bottom bar */}
      <motion.span
        animate={open
          ? { rotate: -45, y: -9, width: '100%' }
          : { rotate: 0, y: 0, width: '60%' }}
        transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
        style={{
          display: 'block',
          position: 'absolute',
          bottom: 0, left: 0,
          height: 2.5,
          background: '#e8f0e8',
          borderRadius: 2,
          transformOrigin: 'center',
        }}
      />
    </div>
  )
}

/* ─── Individual nav link with clip reveal ─── */
function MobileNavLink({
  label, href, num, index, onClick,
}: {
  label: string; href: string; num: string; index: number; onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      style={{
        overflow: 'hidden',
        borderBottom: '1px solid rgba(123,196,122,0.1)',
      }}
    >
      <motion.a
        href={href}
        onClick={onClick}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        exit={{ y: '110%' }}
        transition={{
          delay: index * 0.07 + 0.15,
          duration: 0.65,
          ease: [0.76, 0, 0.24, 1],
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '22px 0',
          textDecoration: 'none',
          color: hovered ? '#7bc47a' : '#e8f0e8',
          transition: 'color 0.25s ease',
          gap: 16,
        }}
      >
        {/* Number */}
        <span style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: '0.75rem',
          color: '#4a8c5c',
          fontWeight: 700,
          letterSpacing: '0.12em',
          minWidth: 28,
          transition: 'color 0.25s ease',
        }}>
          {num}
        </span>

        {/* Label */}
        <span style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(2rem, 8vw, 3.5rem)',
          letterSpacing: '-0.02em',
          lineHeight: 1,
          flex: 1,
        }}>
          {label}
        </span>

        {/* Arrow that slides in on hover */}
        <motion.span
          animate={{ x: hovered ? 0 : -10, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          style={{ fontSize: '1.5rem', color: '#7bc47a' }}
        >
          →
        </motion.span>
      </motion.a>
    </div>
  )
}

/* ─── Main Navbar ─── */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&display=swap');

        * { box-sizing: border-box; }

        .nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 22px;
          border-radius: 999px;
          color: #a8e6a3;
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          background: linear-gradient(135deg, #1a3d28, #2d5a3d 60%, #4a8c5c);
          box-shadow: 0 4px 0 #0f2018, 0 6px 18px rgba(123,196,122,0.22), inset 0 1px 0 rgba(255,255,255,0.1);
          outline: 1px solid rgba(123,196,122,0.25);
          transition: transform 0.18s ease, box-shadow 0.18s ease, color 0.18s ease;
        }
        .nav-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 0 #0f2018, 0 14px 28px rgba(123,196,122,0.38), inset 0 1px 0 rgba(255,255,255,0.15);
          color: #c8f5c8;
        }
        .nav-cta:active {
          transform: translateY(2px);
          box-shadow: 0 1px 0 #0f2018, 0 2px 6px rgba(123,196,122,0.18);
        }

        .desktop-link {
          position: relative;
          color: rgba(232,240,232,0.7);
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding-bottom: 3px;
          transition: color 0.2s ease;
        }
        .desktop-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 1.5px;
          background: linear-gradient(90deg, #2d5a3d, #7bc47a);
          border-radius: 1px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
          box-shadow: 0 0 6px #7bc47a88;
        }
        .desktop-link:hover { color: #7bc47a; }
        .desktop-link:hover::after { transform: scaleX(1); }
      `}</style>

      {/* ── Fixed Top Bar ── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 200,
          height: 70,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(1rem, 4vw, 2.5rem)',
          background: open
            ? '#08160e'
            : scrolled
              ? 'rgba(8,22,14,0.92)'
              : 'transparent',
          backdropFilter: scrolled || open ? 'blur(20px)' : 'none',
          borderBottom: scrolled && !open ? '1px solid rgba(255,255,255,0.05)' : 'none',
          transition: 'background 0.4s ease, border-color 0.4s ease',
        }}
      >
        {/* Logo */}
        <a href="#home" onClick={() => setOpen(false)} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, zIndex: 210 }}>
          <motion.div
            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
            transition={{ duration: 0.5 }}
            style={{
              width: 38, height: 38,
              background: 'linear-gradient(135deg, #2d5a3d, #7bc47a)',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(123,196,122,0.3)',
              flexShrink: 0,
            }}
          >
            <Bus size={19} color="#fff" />
          </motion.div>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '0.95rem', color: '#fff', lineHeight: 1.1 }}>
              E-Jeepney
            </div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.65rem', color: '#7bc47a', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              Davao City
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2.2rem',
        }}
          className="desktop-nav"
        >
          <style>{`
            @media (max-width: 767px) { .desktop-nav { display: none !important; } }
          `}</style>
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className="desktop-link">{link.label}</a>
          ))}
          <a href="#book" className="nav-cta">
            <Zap size={13} style={{ filter: 'drop-shadow(0 0 4px #7bc47a)' }} />
            Book Now
          </a>
        </nav>

        {/* Hamburger (mobile only) */}
        <motion.button
          onClick={() => setOpen(v => !v)}
          whileTap={{ scale: 0.9 }}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            zIndex: 210,
            padding: 6,
            display: 'none',
          }}
          className="hamburger-btn"
          aria-label="Toggle menu"
        >
          <style>{`
            @media (max-width: 767px) { .hamburger-btn { display: flex !important; align-items: center; } }
          `}</style>
          <HamburgerIcon open={open} />
        </motion.button>
      </motion.header>

      {/* ── Full-screen overlay ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Curtain — expands from top */}
            <motion.div
              key="overlay"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              exit={{ clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 150,
                background: '#08160e',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: 'clamp(1rem, 5vw, 3rem)',
                paddingTop: 90,
                paddingBottom: 'clamp(2rem, 6vw, 4rem)',
                overflow: 'hidden',
              }}
            >
              {/* Background decorative elements */}
              <div style={{
                position: 'absolute',
                top: '10%', right: '-5%',
                width: 'min(400px, 60vw)',
                height: 'min(400px, 60vw)',
                background: 'radial-gradient(circle, rgba(45,90,61,0.3) 0%, transparent 65%)',
                borderRadius: '50%',
                pointerEvents: 'none',
              }} />
              <div style={{
                position: 'absolute',
                bottom: '5%', left: '-8%',
                width: 'min(300px, 50vw)',
                height: 'min(300px, 50vw)',
                background: 'radial-gradient(circle, rgba(123,196,122,0.12) 0%, transparent 65%)',
                borderRadius: '50%',
                pointerEvents: 'none',
              }} />

              {/* Nav links */}
              <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {navLinks.map((link, i) => (
                  <MobileNavLink
                    key={link.label}
                    {...link}
                    index={i}
                    onClick={() => setOpen(false)}
                  />
                ))}
              </nav>

              {/* Bottom section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.55, duration: 0.4 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid rgba(123,196,122,0.12)',
                }}
              >
                <div>
                  <div style={{ color: 'rgba(232,240,232,0.4)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
                    Quick action
                  </div>
                  <a
                    href="#book"
                    onClick={() => setOpen(false)}
                    className="nav-cta"
                    style={{ fontSize: '0.9rem', padding: '11px 28px' }}
                  >
                    <Zap size={15} style={{ filter: 'drop-shadow(0 0 5px #7bc47a)' }} />
                    Book a Ride
                  </a>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'rgba(232,240,232,0.35)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>
                    E-Jeepney System
                  </div>
                  <div style={{ color: 'rgba(123,196,122,0.5)', fontSize: '0.7rem', letterSpacing: '0.06em' }}>
                    Davao City, Philippines
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}