import React, { useState, useEffect } from 'react';

/* ─── DESIGN TOKENS ──────────────────────────────────────────────── */
const C = {
  orange:     '#E8620A',
  darkOrange: '#C0500A',
  text:       '#2C2C2C',
  muted:      '#5C5C5C',
  bg:         '#FFF8F0',
  card:       '#FFF3E0',
  cardHover:  '#FFE0B2',
  white:      '#FFFFFF',
  border:     '#F5C99A',
};

/* ─── GLOBAL STYLES ──────────────────────────────────────────────── */
const globalStyle = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Calibri', 'DM Sans', sans-serif; background: ${C.bg}; color: ${C.text}; }
  a { text-decoration: none; color: inherit; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse {
    0%,100% { transform: scale(1); }
    50%      { transform: scale(1.04); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-20px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .fade-up  { animation: fadeUp 0.65s ease both; }
  .delay-1  { animation-delay: 0.1s; }
  .delay-2  { animation-delay: 0.2s; }
  .delay-3  { animation-delay: 0.3s; }
  .delay-4  { animation-delay: 0.4s; }
  .delay-5  { animation-delay: 0.5s; }

  section { padding: 80px 0; }
  @media (max-width: 768px) { section { padding: 52px 0; } }
`;

/* ─── REUSABLE ───────────────────────────────────────────────────── */
const Container = ({ children, style }) => (
  <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 24px', ...style }}>
    {children}
  </div>
);

const Tag = ({ children }) => (
  <span style={{
    background: C.cardHover,
    color: C.darkOrange,
    fontWeight: 600,
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    borderRadius: 4,
    padding: '4px 12px',
    display: 'inline-block',
    marginBottom: 16,
  }}>{children}</span>
);

const SectionTitle = ({ tag, title, sub, center }) => (
  <div style={{ textAlign: center ? 'center' : 'left', marginBottom: 48 }}>
    {tag && <Tag>{tag}</Tag>}
    <h2 style={{
      fontFamily: "'Playfair Display', serif",
      fontSize: 'clamp(28px, 4vw, 42px)',
      fontWeight: 900,
      color: C.text,
      lineHeight: 1.18,
      marginBottom: 14,
    }}>{title}</h2>
    {sub && <p style={{ color: C.muted, fontSize: 17, maxWidth: 600, margin: center ? '0 auto' : 0 }}>{sub}</p>}
  </div>
);

/* ─── NAVBAR ─────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const links = ['About', 'Features', 'How It Works', 'Timeline', 'Team'];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(255,248,240,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? `1px solid ${C.border}` : 'none',
      transition: 'all 0.3s ease',
      padding: '0 24px',
    }}>
      <Container style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${C.orange}, ${C.darkOrange})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, boxShadow: '0 2px 8px rgba(232,98,10,0.3)',
          }}>🍳</span>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: C.text }}>
            Cook<span style={{ color: C.orange }}>Smart</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
              style={{ color: C.muted, fontWeight: 500, fontSize: 15, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = C.orange}
              onMouseLeave={e => e.target.style.color = C.muted}>
              {l}
            </a>
          ))}
          <a href="#demo" style={{
            background: C.orange, color: C.white,
            padding: '9px 22px', borderRadius: 8,
            fontWeight: 600, fontSize: 14,
            boxShadow: '0 2px 10px rgba(232,98,10,0.3)',
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.target.style.background = C.darkOrange}
            onMouseLeave={e => e.target.style.background = C.orange}>
            Try Demo
          </a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'none', flexDirection: 'column', gap: 5, padding: 4,
        }} className="hamburger" aria-label="Menu">
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 24, height: 2,
              background: C.text, borderRadius: 2, transition: 'all 0.3s',
            }} />
          ))}
        </button>
      </Container>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: C.white, padding: '16px 24px 24px',
          borderTop: `1px solid ${C.border}`,
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setMenuOpen(false)}
              style={{ display: 'block', padding: '12px 0', color: C.text, fontWeight: 500, borderBottom: `1px solid ${C.card}` }}>
              {l}
            </a>
          ))}
          <a href="#demo" onClick={() => setMenuOpen(false)} style={{
            display: 'block', marginTop: 16,
            background: C.orange, color: C.white,
            padding: '12px', borderRadius: 8,
            fontWeight: 600, textAlign: 'center',
          }}>Try Demo</a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

/* ─── HERO ───────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      background: `radial-gradient(ellipse at 70% 50%, #FFE0B2 0%, ${C.bg} 60%)`,
      paddingTop: 80,
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '10%', right: '-80px',
        width: 420, height: 420, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(232,98,10,0.12) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', left: '-60px',
        width: 300, height: 300, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(192,80,10,0.08) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <Container>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 60,
          alignItems: 'center',
        }}>
          {/* Left */}
          <div>
           

            <h1 className="fade-up delay-1" style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(36px, 5.5vw, 68px)',
              fontWeight: 900, lineHeight: 1.1,
              color: C.text, marginBottom: 20,
            }}>
              Cook Smart,<br />
              <span style={{ color: C.orange }}>Not Hard.</span>
            </h1>

            <p className="fade-up delay-2" style={{
              fontSize: 18, color: C.muted, lineHeight: 1.7, marginBottom: 36, maxWidth: 480,
            }}>
              An AI-Based Recipe Suggestion System that delivers personalized meal recommendations
              in under 30 seconds — reducing food waste, respecting your diet, and transforming
              everyday cooking.
            </p>

            {/* Stats strip */}
            <div className="fade-up delay-3" style={{
              display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 40,
            }}>
              {[
                { val: '<30s', label: 'Recipe Discovery' },
                { val: '40%', label: 'Less Food Waste' },
                { val: '1000+', label: 'Recipes' },
                { val: '14 Wks', label: 'Timeline' },
              ].map(s => (
                <div key={s.val} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: C.orange, fontFamily: "'Playfair Display', serif" }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: C.muted, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div className="fade-up delay-4" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href="#demo" style={{
                background: C.orange, color: C.white,
                padding: '14px 32px', borderRadius: 10, fontWeight: 700, fontSize: 16,
                boxShadow: '0 4px 18px rgba(232,98,10,0.35)',
                transition: 'all 0.2s', display: 'inline-block',
              }}
                onMouseEnter={e => { e.target.style.background = C.darkOrange; e.target.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.target.style.background = C.orange; e.target.style.transform = 'translateY(0)'; }}>
                🍳 Try the Demo
              </a>
              <a href="#how-it-works" style={{
                background: 'transparent', color: C.text,
                padding: '14px 32px', borderRadius: 10, fontWeight: 600, fontSize: 16,
                border: `2px solid ${C.border}`, transition: 'all 0.2s', display: 'inline-block',
              }}
                onMouseEnter={e => { e.target.style.borderColor = C.orange; e.target.style.color = C.orange; }}
                onMouseLeave={e => { e.target.style.borderColor = C.border; e.target.style.color = C.text; }}>
                See How It Works →
              </a>
            </div>
          </div>

          {/* Right – Floating card mockup */}
          <div className="fade-up delay-2" style={{ display: 'flex', justifyContent: 'center' }}>
            <PhoneMockup />
          </div>
        </div>
      </Container>
    </section>
  );
}

function PhoneMockup() {
  const recipes = [
    { emoji: '🍛', name: 'Chicken Biryani', time: '45 min', cal: '620 kcal', tags: ['Halal', 'Spicy'] },
    { emoji: '🥗', name: 'Quinoa Power Bowl', time: '15 min', cal: '310 kcal', tags: ['Vegan', 'GF'] },
    { emoji: '🍝', name: 'Pasta Primavera', time: '25 min', cal: '480 kcal', tags: ['Vegetarian'] },
  ];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % recipes.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      width: 300, background: C.white,
      borderRadius: 28, boxShadow: '0 24px 64px rgba(0,0,0,0.14)',
      overflow: 'hidden', border: `1px solid ${C.border}`,
      animation: 'pulse 6s ease-in-out infinite',
    }}>
      {/* Phone header */}
      <div style={{ background: `linear-gradient(135deg, ${C.orange}, ${C.darkOrange})`, padding: '20px 20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ color: C.white, fontWeight: 700, fontSize: 16 }}>CookSmart AI</span>
          <span style={{ fontSize: 20 }}>🍳</span>
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.2)', borderRadius: 10,
          padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>🥕 tomato, chicken, rice…</span>
        </div>
      </div>

      {/* Card */}
      <div style={{ padding: 16 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: C.muted, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>AI Suggestions</p>
        {recipes.map((r, i) => (
          <div key={i} style={{
            background: i === active ? C.cardHover : C.card,
            borderRadius: 12, padding: '12px 14px', marginBottom: 10,
            border: i === active ? `1.5px solid ${C.orange}` : `1.5px solid transparent`,
            transition: 'all 0.4s ease',
            animation: i === active ? 'slideIn 0.4s ease both' : 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 28 }}>{r.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{r.name}</div>
                <div style={{ fontSize: 12, color: C.muted }}>{r.time} · {r.cal}</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 5, flexWrap: 'wrap' }}>
                  {r.tags.map(t => (
                    <span key={t} style={{
                      fontSize: 10, fontWeight: 600, background: C.white,
                      color: C.darkOrange, borderRadius: 4, padding: '2px 7px',
                      border: `1px solid ${C.border}`,
                    }}>{t}</span>
                  ))}
                </div>
              </div>
              {i === active && <span style={{ color: C.orange, fontSize: 18 }}>★</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── ABOUT ──────────────────────────────────────────────────────── */
function About() {
  return (
    <section id="about" style={{ background: C.white }}>
      <Container>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 48, alignItems: 'center',
        }}>
          <div>
            <SectionTitle
              tag="The Problem"
              title="Meal planning shouldn't be this hard."
              sub="Conventional recipe-search tools are impersonal, time-consuming, and ignore your ingredients, dietary restrictions, and health goals — leaving kitchens frustrated and pantries wasted."
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { icon: '⏱', text: 'Wasted hours searching through irrelevant recipes' },
                { icon: '🗑', text: 'Food waste from unused ingredients' },
                { icon: '🚫', text: 'No support for Halal, vegan, or dietary restrictions' },
                { icon: '😕', text: 'Generic results that ignore your personal context' },
              ].map(p => (
                <div key={p.icon} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <span style={{
                    width: 40, height: 40, background: C.card, borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0,
                  }}>{p.icon}</span>
                  <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.6, paddingTop: 8 }}>{p.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            background: `linear-gradient(135deg, ${C.card}, ${C.cardHover})`,
            borderRadius: 20, padding: 36,
            border: `1px solid ${C.border}`,
          }}>
            <Tag>Our Solution</Tag>
            <h3 style={{
              fontFamily: "'Playfair Display', serif", fontSize: 28,
              fontWeight: 700, color: C.text, marginBottom: 16,
            }}>AI that knows your fridge</h3>
            <p style={{ color: C.muted, lineHeight: 1.7, marginBottom: 24 }}>
              CookSmart integrates OpenAI / Google Gemini APIs with a curated database of
              1000+ recipes and a clean mobile interface to deliver personalized meal
              suggestions in under 30 seconds.
            </p>
            {[
              '✓  Ingredient-based AI recommendations',
              '✓  Halal, vegan, gluten-free filters',
              '✓  Real-time nutritional insights',
              '✓  Voice input & barcode scanning',
              '✓  Offline access for saved recipes',
            ].map(t => (
              <div key={t} style={{ fontSize: 14, fontWeight: 600, color: C.darkOrange, marginBottom: 8 }}>{t}</div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ─── FEATURES ───────────────────────────────────────────────────── */
function Features() {
  const features = [
    { icon: '🤖', title: 'AI Recipe Engine', desc: 'Powered by OpenAI GPT / Google Gemini to convert your available ingredients into personalized recipe suggestions instantly.' },
    { icon: '🕌', title: 'Dietary Filters', desc: 'Full support for Halal, vegan, gluten-free, diabetic-friendly, and allergy-based filtering — every meal compliant.' },
    { icon: '📊', title: 'Nutrition Dashboard', desc: 'Automatic nutritional breakdown for every recipe — calories, macros, and health insights at a glance.' },
    { icon: '🎙', title: 'Voice & Barcode Input', desc: 'Speak your ingredients or scan barcodes from your pantry. No typing required.' },
    { icon: '📡', title: 'Offline Mode', desc: 'Access your saved recipes even without internet. Perfect for cooking without distractions.' },
    { icon: '⭐', title: 'Rating & Feedback', desc: 'Rate recipes and help the AI learn your taste profile for even smarter recommendations over time.' },
  ];

  return (
    <section id="features" style={{ background: C.bg }}>
      <Container>
        <SectionTitle
          tag="Features"
          title="Everything you need to cook smarter."
          sub="Six powerful capabilities designed to make daily meal planning effortless, healthy, and personal."
          center
        />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 80} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeatureCard({ icon, title, desc, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? C.cardHover : C.white,
        border: `1.5px solid ${hovered ? C.orange : C.border}`,
        borderRadius: 16, padding: '28px 24px',
        transition: 'all 0.25s ease',
        cursor: 'default',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? '0 8px 32px rgba(232,98,10,0.14)' : '0 2px 8px rgba(0,0,0,0.04)',
      }}>
      <div style={{
        width: 52, height: 52, background: C.card,
        borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 26, marginBottom: 18,
        border: `1px solid ${C.border}`,
      }}>{icon}</div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: C.text, marginBottom: 10 }}>{title}</h3>
      <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}

/* ─── HOW IT WORKS ───────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { n: '01', icon: '📝', title: 'Input Your Ingredients', desc: 'Type, speak, or scan barcodes of ingredients you have at home.' },
    { n: '02', icon: '⚙️', title: 'Set Preferences', desc: 'Choose dietary filters: Halal, vegan, gluten-free, calorie targets, cuisine style.' },
    { n: '03', icon: '🤖', title: 'AI Generates Recipes', desc: 'The AI processes your input via GPT / Gemini API and matches against 1000+ recipes.' },
    { n: '04', icon: '🍽', title: 'Cook & Rate', desc: 'Follow step-by-step instructions, view nutritional info, then rate to train your profile.' },
  ];

  return (
    <section id="how-it-works" style={{ background: C.white }}>
      <Container>
        <SectionTitle
          tag="How It Works"
          title="From fridge to fork in four steps."
          sub="Our streamlined AI pipeline delivers a personalized recipe in under 30 seconds."
          center
        />

        {/* Steps */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 0, position: 'relative',
        }}>
          {steps.map((s, i) => (
            <div key={s.n} style={{ position: 'relative', padding: '0 16px', textAlign: 'center', marginBottom: 32 }}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div style={{
                  position: 'absolute', top: 32, left: '60%', right: '-40%',
                  height: 2, background: `linear-gradient(to right, ${C.orange}, ${C.border})`,
                  zIndex: 0,
                }} className="connector" />
              )}
              <div style={{
                width: 64, height: 64, background: `linear-gradient(135deg, ${C.orange}, ${C.darkOrange})`,
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px', fontSize: 28, position: 'relative', zIndex: 1,
                boxShadow: '0 4px 16px rgba(232,98,10,0.35)',
              }}>{s.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.orange, letterSpacing: 1.5, marginBottom: 8 }}>STEP {s.n}</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 768px) { .connector { display: none; } }
        `}</style>
      </Container>
    </section>
  );
}

/* ─── DEMO (interactive) ─────────────────────────────────────────── */
function Demo() {
  const [ingredients, setIngredients] = useState('');
  const [diet, setDiet] = useState('halal');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const mockRecipes = {
    halal:  { emoji: '🍛', name: 'Chicken Karahi', time: '35 min', cal: '540 kcal', desc: 'A rich, aromatic chicken dish slow-cooked in a karahi with tomatoes and green chilies. Perfect for a family dinner.' },
    vegan:  { emoji: '🥘', name: 'Chickpea Masala', time: '25 min', cal: '380 kcal', desc: 'Hearty chickpeas in a spiced tomato-onion gravy. Protein-packed and completely plant-based.' },
    'gluten-free': { emoji: '🍲', name: 'Lamb & Lentil Shorba', time: '50 min', cal: '460 kcal', desc: 'Slow-simmered lamb with red lentils and warming spices. A deeply nourishing gluten-free bowl.' },
    diabetic: { emoji: '🥗', name: 'Grilled Salmon Bowl', time: '20 min', cal: '340 kcal', desc: 'Flaky grilled salmon over cauliflower rice with cucumber raita. Low-glycemic and delicious.' },
  };

  const handleSearch = () => {
    if (!ingredients.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setLoading(false);
      setResult(mockRecipes[diet] || mockRecipes.halal);
    }, 1800);
  };

  return (
    <section id="demo" style={{ background: `linear-gradient(135deg, ${C.card} 0%, ${C.bg} 100%)` }}>
      <Container>
        <SectionTitle
          tag="Live Demo"
          title="Try CookSmart right now."
          sub="Enter some ingredients and see how the AI suggests a recipe in seconds."
          center
        />

        <div style={{
          maxWidth: 640, margin: '0 auto',
          background: C.white, borderRadius: 20, padding: '36px 32px',
          boxShadow: '0 8px 40px rgba(0,0,0,0.10)', border: `1px solid ${C.border}`,
        }}>
          {/* Ingredients */}
          <label style={{ display: 'block', fontWeight: 700, color: C.text, marginBottom: 8, fontSize: 14 }}>
            🥕 What ingredients do you have?
          </label>
          <input
            value={ingredients}
            onChange={e => setIngredients(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder="e.g. chicken, tomato, onion, rice…"
            style={{
              width: '100%', padding: '14px 16px', fontSize: 15,
              border: `1.5px solid ${C.border}`, borderRadius: 10,
              outline: 'none', fontFamily: 'Calibri, sans-serif',
              color: C.text, background: C.bg, marginBottom: 20,
              transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = C.orange}
            onBlur={e => e.target.style.borderColor = C.border}
          />

          {/* Dietary filter */}
          <label style={{ display: 'block', fontWeight: 700, color: C.text, marginBottom: 10, fontSize: 14 }}>
            🍽 Dietary preference
          </label>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
            {['halal', 'vegan', 'gluten-free', 'diabetic'].map(d => (
              <button key={d} onClick={() => setDiet(d)} style={{
                padding: '8px 18px', borderRadius: 8, fontSize: 14, fontWeight: 600,
                border: `1.5px solid ${diet === d ? C.orange : C.border}`,
                background: diet === d ? C.orange : C.white,
                color: diet === d ? C.white : C.muted,
                cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize',
              }}>{d}</button>
            ))}
          </div>

          <button onClick={handleSearch} style={{
            width: '100%', background: C.orange, color: C.white,
            padding: '15px', borderRadius: 10, fontSize: 16, fontWeight: 700,
            border: 'none', cursor: 'pointer',
            boxShadow: '0 4px 18px rgba(232,98,10,0.3)',
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.target.style.background = C.darkOrange}
            onMouseLeave={e => e.target.style.background = C.orange}>
            {loading ? '🤖 Generating recipe…' : '🍳 Suggest a Recipe'}
          </button>

          {/* Loading */}
          {loading && (
            <div style={{ textAlign: 'center', padding: '28px 0' }}>
              <div style={{
                width: 40, height: 40, border: `3px solid ${C.card}`,
                borderTop: `3px solid ${C.orange}`, borderRadius: '50%',
                animation: 'spin 0.8s linear infinite', margin: '0 auto 12px',
              }} />
              <p style={{ color: C.muted, fontSize: 14 }}>AI is cooking up something great…</p>
            </div>
          )}

          {/* Result */}
          {result && (
            <div style={{
              marginTop: 24,
              background: C.card, borderRadius: 14, padding: 24,
              border: `1.5px solid ${C.orange}`,
              animation: 'fadeUp 0.5s ease both',
            }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 48 }}>{result.emoji}</span>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: C.text, marginBottom: 4 }}>{result.name}</h3>
                  <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
                    <span style={{ fontSize: 13, color: C.muted, fontWeight: 600 }}>⏱ {result.time}</span>
                    <span style={{ fontSize: 13, color: C.muted, fontWeight: 600 }}>🔥 {result.cal}</span>
                  </div>
                  <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.6 }}>{result.desc}</p>
                  <button style={{
                    marginTop: 14, background: C.orange, color: C.white,
                    padding: '9px 20px', borderRadius: 8, border: 'none',
                    fontWeight: 600, fontSize: 13, cursor: 'pointer',
                  }}>View Full Recipe →</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/* ─── TIMELINE ───────────────────────────────────────────────────── */
function Timeline() {
  const phases = [
    { week: 'Week 1–2',  phase: 'Requirements Analysis', icon: '📋', color: '#E8620A', desc: 'Stakeholder interviews, user story mapping, technology selection, project planning.' },
    { week: 'Week 3–4',  phase: 'Design Phase',           icon: '🎨', color: '#D05A0A', desc: 'UI/UX wireframes, system architecture, database schema, API integration planning.' },
    { week: 'Week 5–10', phase: 'Development',            icon: '💻', color: '#B84E0A', desc: 'Mobile app development, AI API integration, database population, feature build.' },
    { week: 'Week 11–13',phase: 'Testing & QA',           icon: '🧪', color: '#A04208', desc: 'Unit testing, integration testing, UAT, bug fixes, performance benchmarking.' },
    { week: 'Week 14',   phase: 'Deployment',             icon: '🚀', color: '#8A3A08', desc: 'App store submission, server deployment, documentation handover, stakeholder review.' },
  ];

  return (
    <section id="timeline" style={{ background: C.white }}>
      <Container>
        <SectionTitle
          tag="Timeline"
          title="14 Weeks to Launch."
          sub="A clear, realistic Agile development roadmap from kickoff to App Store."
        />
        <div style={{ position: 'relative', maxWidth: 700 }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 24, top: 12, bottom: 12, width: 2,
            background: `linear-gradient(to bottom, ${C.orange}, ${C.border})`,
          }} />
          {phases.map((p, i) => (
            <div key={p.phase} style={{
              display: 'flex', gap: 24, marginBottom: 36, position: 'relative',
              animation: `fadeUp 0.5s ease ${i * 0.08}s both`,
            }}>
              <div style={{
                width: 50, height: 50, borderRadius: '50%', flexShrink: 0,
                background: p.color, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 22, zIndex: 1,
                boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
              }}>{p.icon}</div>
              <div style={{
                flex: 1, background: C.card, borderRadius: 12, padding: '16px 20px',
                border: `1px solid ${C.border}`,
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.orange, letterSpacing: 1.2, marginBottom: 4 }}>{p.week}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 6 }}>{p.phase}</h3>
                <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─── TECH STACK ─────────────────────────────────────────────────── */
function TechStack() {
  const techs = [
    { name: 'OpenAI GPT', cat: 'AI / ML', emoji: '🤖' },
    { name: 'Google Gemini', cat: 'AI / ML', emoji: '♊' },
    { name: 'React Native', cat: 'Mobile', emoji: '📱' },
    { name: 'Flutter', cat: 'Mobile', emoji: '🐦' },
    { name: 'Node.js', cat: 'Backend', emoji: '🟢' },
    { name: 'Firebase', cat: 'Database', emoji: '🔥' },
    { name: 'Supabase', cat: 'Database', emoji: '⚡' },
    { name: 'Google Cloud', cat: 'Cloud', emoji: '☁️' },
  ];

  return (
    <section style={{ background: C.bg }}>
      <Container>
        <SectionTitle tag="Tech Stack" title="Built on proven, modern technology." center />
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center',
        }}>
          {techs.map(t => (
            <div key={t.name} style={{
              background: C.white, border: `1.5px solid ${C.border}`,
              borderRadius: 12, padding: '14px 20px',
              display: 'flex', alignItems: 'center', gap: 10,
              fontSize: 14, fontWeight: 600, color: C.text,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.orange; e.currentTarget.style.background = C.card; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.white; }}>
              <span style={{ fontSize: 20 }}>{t.emoji}</span>
              <div>
                <div>{t.name}</div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.muted }}>{t.cat}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─── TEAM ───────────────────────────────────────────────────────── */
function Team() {
  const members = [
    { name: 'Kashul Huda Zainab', id: '4656/FOC/BSSE/F23', role: 'Lead Developer & AI Integration', emoji: '👩‍💻' },
    { name: 'Fatima Bibi', id: '4720/FOC/BSSE/F23', role: 'UI/UX Designer & Backend Engineer', emoji: '👩‍🎨' },
  ];

  return (
    <section id="team" style={{ background: C.white }}>
      <Container>
        <SectionTitle
          tag="The Team"
          title="Meet the builders."
          sub="6th Semester students at International Islamic University, Islamabad."
          center
        />
        <div style={{
          display: 'flex', gap: 28, justifyContent: 'center', flexWrap: 'wrap',
        }}>
          {members.map(m => (
            <div key={m.name} style={{
              background: C.card, borderRadius: 20, padding: '36px 32px',
              textAlign: 'center', width: 280, border: `1.5px solid ${C.border}`,
              transition: 'all 0.25s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.orange; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'none'; }}>
              <div style={{
                width: 80, height: 80, background: `linear-gradient(135deg, ${C.orange}, ${C.darkOrange})`,
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 36, margin: '0 auto 20px', boxShadow: '0 4px 16px rgba(232,98,10,0.3)',
              }}>{m.emoji}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: C.text, marginBottom: 6 }}>{m.name}</h3>
              <p style={{ fontSize: 12, color: C.orange, fontWeight: 600, marginBottom: 8 }}>{m.id}</p>
              <p style={{ fontSize: 13, color: C.muted }}>{m.role}</p>
              <div style={{
                marginTop: 16, background: C.white, borderRadius: 8,
                padding: '6px 12px', display: 'inline-block',
                fontSize: 12, fontWeight: 600, color: C.muted,
              }}>IIUI · Technical & Business Writing</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      background: C.text, color: C.white, padding: '48px 0 28px',
    }}>
      <Container>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 36, marginBottom: 40,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{
                width: 36, height: 36, borderRadius: 10,
                background: `linear-gradient(135deg, ${C.orange}, ${C.darkOrange})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
              }}>🍳</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20 }}>
                Cook<span style={{ color: C.orange }}>Smart</span>
              </span>
            </div>
            <p style={{ color: '#A0A0A0', fontSize: 14, lineHeight: 1.6 }}>
              "Cook Smart, Not Hard — because every meal should be a masterpiece."
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 }}>Navigation</h4>
            {['About', 'Features', 'How It Works', 'Timeline', 'Team'].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`} style={{
                display: 'block', color: '#A0A0A0', fontSize: 14, marginBottom: 8,
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = C.orange}
                onMouseLeave={e => e.target.style.color = '#A0A0A0'}>
                {l}
              </a>
            ))}
          </div>

          {/* Budget */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 }}>Project Budget</h4>
            {[
              ['AI API Access', 'PKR 15,000'],
              ['Cloud Hosting', 'PKR 5,000'],
              ['App Store Accounts', 'PKR 12,000'],
              ['Testing & QA', 'PKR 8,000'],
              ['Total', 'PKR 48,000'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: '#A0A0A0', fontSize: 13 }}>{k}</span>
                <span style={{ color: k === 'Total' ? C.orange : C.white, fontWeight: k === 'Total' ? 700 : 400, fontSize: 13 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ color: '#606060', fontSize: 13 }}>
            © 2024 CookSmart AI · IIUI · Technical & Business Writing · 6th Semester
          </p>
          <p style={{ color: '#606060', fontSize: 13 }}>Built with ❤️ and 🍳</p>
        </div>
      </Container>
    </footer>
  );
}

/* ─── APP ────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <style>{globalStyle}</style>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <HowItWorks />
      <Demo />
      <TechStack />
      <Timeline />
      <Team />
      <Footer />
    </>
  );
}
