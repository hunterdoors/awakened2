import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════════════
   AWAKENED PILATES — Light Editorial Wellness Redesign
   Aesthetic: Airy, luminous, editorial. Warm ivory canvas with 
   muted sage and clay accents. Generous whitespace. Refined restraint.
   ═══════════════════════════════════════════════════════════════════ */

// ─── Scroll-triggered fade ──────────────────────────────────────────
function FadeIn({ children, delay = 0, className = "", style = {} }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("ap-visible"); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`ap-fade ${className}`} style={{ ...style, transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

// ─── Thin rule divider ──────────────────────────────────────────────
function Rule({ width = 48, style = {} }) {
  return <div style={{ width, height: 1, background: "var(--sage)", margin: "0 auto", ...style }} />;
}

// ─── Pill tag ───────────────────────────────────────────────────────
function Tag({ children }) {
  return (
    <span style={{
      display: "inline-block", fontFamily: "var(--sans)", fontSize: 10, letterSpacing: 2.5,
      textTransform: "uppercase", color: "var(--sage-dark)", padding: "5px 14px",
      border: "1px solid var(--sage-border)", borderRadius: 20,
    }}>{children}</span>
  );
}

// ─── CTA Button ─────────────────────────────────────────────────────
function Btn({ children, onClick, variant = "outline" }) {
  const base = {
    fontFamily: "var(--sans)", fontSize: 11, letterSpacing: 3, textTransform: "uppercase",
    padding: "15px 44px", cursor: "pointer", transition: "all 0.4s cubic-bezier(.25,.8,.25,1)",
    borderRadius: 0, display: "inline-block",
  };
  const styles = variant === "filled"
    ? { ...base, background: "var(--sage)", border: "1px solid var(--sage)", color: "#fff" }
    : { ...base, background: "transparent", border: "1px solid var(--sage)", color: "var(--sage-dark)" };

  return (
    <button
      onClick={onClick}
      style={styles}
      onMouseEnter={(e) => {
        if (variant === "filled") { e.target.style.background = "var(--sage-dark)"; }
        else { e.target.style.background = "var(--sage)"; e.target.style.color = "#fff"; }
      }}
      onMouseLeave={(e) => {
        if (variant === "filled") { e.target.style.background = "var(--sage)"; }
        else { e.target.style.background = "transparent"; e.target.style.color = "var(--sage-dark)"; }
      }}
    >{children}</button>
  );
}

// ─── Section label ──────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <div style={{
      fontFamily: "var(--sans)", fontSize: 10.5, letterSpacing: 5, textTransform: "uppercase",
      color: "var(--sage)", marginBottom: 20, fontWeight: 500,
    }}>{children}</div>
  );
}

/* ═════════════════════════════════════════════════════════════════
   NAVIGATION
   ═════════════════════════════════════════════════════════════════ */
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => setMobileOpen(false), [page]);

  const links = [
    { key: "home", label: "Home" },
    { key: "about", label: "About" },
    { key: "team", label: "Our Team" },
    { key: "classes", label: "Classes" },
    { key: "visit", label: "Before You Visit" },
    { key: "schedule", label: "Schedule" },
    { key: "contact", label: "Contact" },
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(252,250,246,0.92)" : "rgba(252,250,246,0.0)",
        backdropFilter: scrolled ? "blur(16px) saturate(1.2)" : "none",
        borderBottom: scrolled ? "1px solid rgba(139,152,137,0.12)" : "1px solid transparent",
        transition: "all 0.5s cubic-bezier(.25,.8,.25,1)",
      }}>
        <div style={{
          maxWidth: 1320, margin: "0 auto", padding: "0 40px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: scrolled ? 64 : 84, transition: "height 0.5s ease",
        }}>
          {/* Logo */}
          <div onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 300, color: "var(--ink)", letterSpacing: 1 }}>
              Awakened
            </div>
            <div style={{ fontFamily: "var(--sans)", fontSize: 8.5, letterSpacing: 4.5, textTransform: "uppercase", color: "var(--sage)", fontWeight: 500, marginTop: -2 }}>
              Pilates Studio
            </div>
          </div>

          {/* Desktop */}
          <div className="ap-desktop-nav" style={{ display: "flex", alignItems: "center", gap: 36 }}>
            {links.map(l => (
              <button key={l.key} onClick={() => setPage(l.key)} style={{
                background: "none", border: "none", cursor: "pointer", padding: "4px 0",
                fontFamily: "var(--sans)", fontSize: 11, letterSpacing: 2, textTransform: "uppercase",
                color: page === l.key ? "var(--sage-dark)" : "var(--text-muted)",
                fontWeight: page === l.key ? 500 : 400,
                borderBottom: page === l.key ? "1.5px solid var(--sage)" : "1.5px solid transparent",
                transition: "all 0.3s",
              }}>{l.label}</button>
            ))}
          </div>

          {/* Mobile toggle */}
          <button className="ap-mobile-btn" onClick={() => setMobileOpen(!mobileOpen)} style={{
            background: "none", border: "none", cursor: "pointer", padding: 8, display: "none",
          }}>
            <svg width="22" height="16" viewBox="0 0 22 16">
              {mobileOpen ? (
                <>
                  <line x1="2" y1="2" x2="20" y2="14" stroke="var(--ink)" strokeWidth="1.5" />
                  <line x1="2" y1="14" x2="20" y2="2" stroke="var(--ink)" strokeWidth="1.5" />
                </>
              ) : (
                <>
                  <line x1="0" y1="1" x2="22" y2="1" stroke="var(--ink)" strokeWidth="1.5" />
                  <line x1="4" y1="8" x2="22" y2="8" stroke="var(--ink)" strokeWidth="1.5" />
                  <line x1="8" y1="15" x2="22" y2="15" stroke="var(--ink)" strokeWidth="1.5" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 999,
        background: "rgba(252,250,246,0.98)", backdropFilter: "blur(24px)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24,
        opacity: mobileOpen ? 1 : 0, pointerEvents: mobileOpen ? "auto" : "none",
        transition: "opacity 0.4s ease",
      }}>
        {links.map((l, i) => (
          <button key={l.key} onClick={() => setPage(l.key)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "var(--serif)", fontSize: 28, fontWeight: 300,
            color: page === l.key ? "var(--sage)" : "var(--ink)",
            transform: mobileOpen ? "translateY(0)" : "translateY(12px)",
            opacity: mobileOpen ? 1 : 0,
            transition: `all 0.4s ${i * 0.05}s ease`,
          }}>{l.label}</button>
        ))}
      </div>
    </>
  );
}

/* ═════════════════════════════════════════════════════════════════
   HOME PAGE
   ═════════════════════════════════════════════════════════════════ */
function HomePage({ setPage }) {
  return (
    <>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden", background: "var(--canvas)",
      }}>
        {/* Soft radial glow */}
        <div style={{ position: "absolute", top: "-20%", right: "-10%", width: "60vw", height: "60vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(181,197,175,0.15) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: "40vw", height: "40vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(198,183,168,0.1) 0%, transparent 60%)", pointerEvents: "none" }} />

        <div style={{ textAlign: "center", padding: "0 24px", position: "relative", zIndex: 1, maxWidth: 760 }}>
          <div className="ap-hero-label" style={{ fontFamily: "var(--sans)", fontSize: 11, letterSpacing: 6, color: "var(--sage)", textTransform: "uppercase", marginBottom: 36, fontWeight: 500 }}>
            Parksville's Premier Reformer Studio
          </div>
          <h1 className="ap-hero-title" style={{
            fontFamily: "var(--serif)", fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 300,
            color: "var(--ink)", lineHeight: 1.0, margin: "0 0 12px", letterSpacing: -1.5,
          }}>
            Awakened
          </h1>
          <h1 className="ap-hero-title2" style={{
            fontFamily: "var(--serif)", fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 300,
            color: "var(--ink)", lineHeight: 1.0, margin: "0 0 40px",
            fontStyle: "italic", letterSpacing: -1,
          }}>
            Pilates
          </h1>
          <Rule width={56} />
          <p className="ap-hero-sub" style={{
            fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2, color: "var(--text-muted)",
            maxWidth: 480, margin: "36px auto 48px", fontWeight: 300, letterSpacing: 0.3,
          }}>
            An intimate studio experience where mindful movement, expert instruction, and refined wellness converge to reveal your strongest, most aligned self.
          </p>
          <div className="ap-hero-cta">
            <Btn onClick={() => setPage("classes")} variant="filled">Explore Classes</Btn>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="ap-scroll-cue" style={{
          position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        }}>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, var(--sage), transparent)" }} />
          <span style={{ fontFamily: "var(--sans)", fontSize: 9, letterSpacing: 3, color: "var(--sage)", textTransform: "uppercase" }}>Discover</span>
        </div>
      </section>

      {/* Philosophy */}
      <section style={{ padding: "120px 24px", background: "var(--warm-white)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <SectionLabel>Our Philosophy</SectionLabel>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(30px, 4vw, 46px)", fontWeight: 300, color: "var(--ink)", lineHeight: 1.25, marginBottom: 32 }}>
              Your Body Was<br />Designed to Flourish
            </h2>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2.1, color: "var(--text-muted)", fontWeight: 300 }}>
              Through the refined practice of the Pilates method, you align not only your physical form but your emotional and energetic well-being in harmony. We weave breath, intention, and precision into every session—awakening you to your most radiant self and your most inspired life.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}><div style={{ marginTop: 48 }}><Rule /></div></FadeIn>
        </div>
      </section>

      {/* Three Pillars */}
      <section style={{ padding: "100px 24px 120px", background: "var(--canvas)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 72 }}>
              <SectionLabel>The Awakened Difference</SectionLabel>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 300, color: "var(--ink)" }}>Three Pillars of Practice</h2>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48 }}>
            {[
              { num: "01", title: "Intention", text: "Every movement is purposeful. We guide you to connect breath, body, and mind with deliberate, conscious awareness in every session." },
              { num: "02", title: "Transformation", text: "Beyond building physical strength, we cultivate a holistic shift—aligning your body, emotions, and energy into a unified sense of vitality." },
              { num: "03", title: "Excellence", text: "Our STOTT-certified instructors bring artistry, precision, and deep expertise to your practice, ensuring continued and measurable growth." },
            ].map((p, i) => (
              <FadeIn key={p.num} delay={i * 0.12}>
                <div style={{ position: "relative", padding: "40px 0" }}>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 64, fontWeight: 300, color: "var(--sage-light)", position: "absolute", top: 0, left: 0, lineHeight: 1, opacity: 0.5 }}>{p.num}</div>
                  <div style={{ paddingTop: 48, paddingLeft: 8 }}>
                    <h3 style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 400, color: "var(--ink)", marginBottom: 14 }}>{p.title}</h3>
                    <p style={{ fontFamily: "var(--sans)", fontSize: 14, lineHeight: 1.95, color: "var(--text-muted)", fontWeight: 300 }}>{p.text}</p>
                  </div>
                  <div style={{ width: "100%", height: 1, background: "var(--sage-border)", marginTop: 40 }} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings Snapshot */}
      <section style={{ padding: "100px 24px", background: "var(--sage-bg)" }}>
        <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <SectionLabel>What We Offer</SectionLabel>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 300, color: "var(--ink)", marginBottom: 28 }}>
              Curated for Every Level
            </h2>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2, color: "var(--text-muted)", fontWeight: 300, maxWidth: 600, margin: "0 auto 48px" }}>
              From foundational reformer technique to athletic conditioning, our thoughtfully designed class menu meets you where you are and guides you further. Our schedule evolves every eight weeks to keep your practice dynamic.
            </p>
            <Btn onClick={() => setPage("classes")}>View Classes & Pricing</Btn>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "120px 24px", background: "var(--canvas)", textAlign: "center" }}>
        <FadeIn>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 300, color: "var(--ink)", lineHeight: 1.2, marginBottom: 24 }}>
            Begin Your Journey
          </h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "var(--text-muted)", fontWeight: 300, marginBottom: 44, maxWidth: 460, margin: "0 auto 44px", lineHeight: 1.9 }}>
            Whether you're stepping onto the reformer for the first time or deepening a lifelong practice, we welcome you warmly.
          </p>
          <Btn onClick={() => setPage("contact")} variant="filled">Get in Touch</Btn>
        </FadeIn>
      </section>
    </>
  );
}

/* ═════════════════════════════════════════════════════════════════
   ABOUT PAGE
   ═════════════════════════════════════════════════════════════════ */
function AboutPage() {
  return (
    <section style={{ paddingTop: 150, paddingBottom: 120, background: "var(--canvas)" }}>
      <div style={{ maxWidth: 740, margin: "0 auto", padding: "0 24px" }}>
        <FadeIn>
          <SectionLabel>Our Story</SectionLabel>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(38px, 5vw, 58px)", fontWeight: 300, color: "var(--ink)", lineHeight: 1.15, marginBottom: 20 }}>
            About <span style={{ fontStyle: "italic" }}>Awakened</span>
          </h1>
          <Rule width={48} style={{ margin: "0 0 56px" }} />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div style={{ marginBottom: 56 }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 400, color: "var(--sage-dark)", marginBottom: 18 }}>Our Mission</h3>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2.1, color: "var(--text-muted)", fontWeight: 300 }}>
              Awakened Pilates is devoted to delivering an exceptional movement experience through passionate, knowledgeable instruction in an intimate studio setting. We challenge and inspire you to forge a deeper connection with your body—empowering you to achieve your wellness and lifestyle aspirations with confidence and grace.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.18}>
          <div style={{ marginBottom: 56 }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 400, color: "var(--sage-dark)", marginBottom: 18 }}>What We Believe</h3>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2.1, color: "var(--text-muted)", fontWeight: 300 }}>
              We hold the conviction that your body is designed to flourish. Through the refined practice of Pilates, you align not only your physical form but your emotional and energetic well-being in harmony. By uniting breath, intention, concentration, and coordination, this practice awakens you to your most radiant self and your most inspired life.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.24}>
          <div>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 400, color: "var(--sage-dark)", marginBottom: 18 }}>What We Offer</h3>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2.1, color: "var(--text-muted)", fontWeight: 300, marginBottom: 16 }}>
              Our STOTT-certified instructors bring artistry and expertise to every session, guiding you toward accelerated improvements in posture, mobility, flexibility, strength, and whole-body function.
            </p>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2.1, color: "var(--text-muted)", fontWeight: 300, marginBottom: 16 }}>
              We offer beginner and intermediate reformer classes across two formats: Foundation, rooted in classical technique, and Flow, designed for athletic conditioning—ensuring every client finds their ideal path.
            </p>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2.1, color: "var(--text-muted)", fontWeight: 300 }}>
              Our schedule evolves every eight weeks, keeping your practice dynamic, challenging, and endlessly rewarding.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   TEAM PAGE
   ═════════════════════════════════════════════════════════════════ */
function TeamPage() {
  const team = [
    { name: "Danica Levy", role: "Studio Founder & Lead Instructor", initial: "DL", bio: "With a profound dedication to mindful movement, Danica founded Awakened Pilates to create a sanctuary where clients feel supported, encouraged, challenged, and celebrated. Her philosophy centers on the conscious interplay of mind, body, and breath—a union she believes makes anything possible." },
    { name: "Alysha Ohara", role: "Client Experience Director", initial: "AO", bio: "Alysha ensures every interaction with our studio is seamless and welcoming. Her own love for Pilates, discovered upon joining the Awakened community, fuels her commitment to an exceptional client experience. She's available by phone, text, or email to guide your journey." },
    { name: "Jinnie Seo", role: "Instructor", initial: "JS", bio: "Jinnie brings a versatile, deeply personalized approach from her dual background in athletic training and Pilates. Whether building strength, improving flexibility, or rehabilitating an injury, her sessions leave you feeling confident, aligned, and empowered." },
    { name: "Brianne", role: "Instructor", initial: "B", bio: "Brianne's teaching nurtures each client's innate connection with their body, guiding them toward deeper self-awareness and more functional movement. Rooted in timeless Pilates principles, she unlocks the transformative power of mindful, purposeful practice." },
    { name: "Isabel Yvette Ohs", role: "Instructor", initial: "IO", bio: "With over three years of yoga teaching experience, Isabel's move into Pilates was a natural evolution. She creates classes that feel welcoming to all—building from mind-body-breath connection before inviting you to find your flow with intention and joyful exploration." },
  ];

  return (
    <section style={{ paddingTop: 150, paddingBottom: 120, background: "var(--canvas)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <SectionLabel>The People Behind Your Practice</SectionLabel>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(38px, 5vw, 58px)", fontWeight: 300, color: "var(--ink)", marginBottom: 20, lineHeight: 1.15 }}>Our Team</h1>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2, color: "var(--text-muted)", fontWeight: 300, maxWidth: 500, margin: "0 auto" }}>
              Unique expertise, shared passion, and an unwavering commitment to your growth.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {team.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.08}>
              <div className="ap-team-card" style={{
                display: "grid", gridTemplateColumns: "88px 1fr", gap: 36, padding: 44,
                background: "var(--warm-white)", borderRadius: 2,
                border: "1px solid var(--sage-border)",
                transition: "box-shadow 0.5s cubic-bezier(.25,.8,.25,1), border-color 0.4s",
                alignItems: "start",
              }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 40px rgba(139,152,137,0.1)"; e.currentTarget.style.borderColor = "var(--sage)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--sage-border)"; }}
              >
                <div style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: "var(--sage-bg)", border: "1px solid var(--sage-border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 300, color: "var(--sage-dark)" }}>{t.initial}</span>
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 400, color: "var(--ink)", marginBottom: 4 }}>{t.name}</h3>
                  <div style={{ fontFamily: "var(--sans)", fontSize: 10.5, letterSpacing: 2.5, textTransform: "uppercase", color: "var(--sage)", fontWeight: 500, marginBottom: 18 }}>{t.role}</div>
                  <p style={{ fontFamily: "var(--sans)", fontSize: 14, lineHeight: 1.95, color: "var(--text-muted)", fontWeight: 300 }}>{t.bio}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   CLASSES & PRICING PAGE
   ═════════════════════════════════════════════════════════════════ */
function ClassesPage() {
  const classes = [
    { name: "Introduction to Reformer", tag: "Required First", desc: "Your gateway to the reformer. We introduce the equipment and essential repertoire in a supportive setting, ensuring a confident transition into our regular class offerings." },
    { name: "Essential Foundation", tag: "Beginner", desc: "Build a strong, precise foundation. Meticulously designed to familiarize you with fundamental exercises and reformer mechanics—leaving you energized and lengthened after every session." },
    { name: "Essential Flow", tag: "Beginner · Athletic", desc: "The essential principles through a dynamic, athletic lens. Flowing sequences and conditioning work at an elevated pace deepen your understanding of movement on the reformer." },
    { name: "Intermediate Foundation", tag: "Intermediate", desc: "Advance beyond the essentials with refined precision, control, and strength. Connect with your body in increasingly dynamic and rewarding ways." },
    { name: "Intermediate Flow", tag: "Intermediate · Athletic", desc: "Spirited and fast-paced, with inventive variations on classical exercises. Builds strength and brings fresh, invigorating energy to your practice." },
    { name: "Slow Burn Sculpt", tag: "Mat · All Levels", desc: "A slow-burn, full-body sculpting experience blending strength with grounding, mindful movement. Flowing transitions, intentional holds, and focused breathwork awaken deep core strength." },
    { name: "Booty Burn", tag: "Targeted", desc: "Lower-body focused Pilates designed to sculpt, lift, and strengthen your glutes and legs. Controlled movements with deep engagement—fun, playful, and delightfully challenging." },
    { name: "Joy of Mobility", tag: "Restorative", desc: "For those navigating limited flexibility, mild chronic discomfort, or lingering injuries. Gently develops mobility, enhances flexibility, and provides meaningful relief." },
  ];

  const pricing = [
    { label: "Introductory", sub: "3 Classes", price: "$60", note: "Perfect for new clients" },
    { label: "Class Bundle", sub: "5 Classes", price: "$100", note: "Our most popular" },
    { label: "Single Session", sub: "Drop-in", price: "$35", note: "Per class" },
    { label: "Private", sub: "1 : 1", price: "$115", note: "Personalized instruction" },
    { label: "Semi-Private", sub: "2 : 1", price: "$140", note: "Share with a partner" },
  ];

  return (
    <section style={{ paddingTop: 150, paddingBottom: 0, background: "var(--canvas)" }}>
      <div style={{ maxWidth: 940, margin: "0 auto", padding: "0 24px" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionLabel>Our Offerings</SectionLabel>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(38px, 5vw, 58px)", fontWeight: 300, color: "var(--ink)", lineHeight: 1.15, marginBottom: 20 }}>
              Classes <span style={{ fontStyle: "italic" }}>&</span> Pricing
            </h1>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2, color: "var(--text-muted)", fontWeight: 300, maxWidth: 520, margin: "0 auto" }}>
              Curated to meet you where you are and guide you further—from your very first session to advanced practice.
            </p>
          </div>
        </FadeIn>

        {/* What to Expect */}
        <FadeIn>
          <div style={{
            padding: "48px 52px", background: "var(--sage-bg)", borderRadius: 2, marginBottom: 80,
            borderLeft: "3px solid var(--sage)",
          }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 400, color: "var(--ink)", marginBottom: 16 }}>What to Expect</h3>
            <p style={{ fontFamily: "var(--sans)", fontSize: 14, lineHeight: 2, color: "var(--text-muted)", fontWeight: 300, margin: 0 }}>
              Prepare to discover muscles you never knew existed. Expect deeper, calmer breathing and improved mobility from your very first session. Leave standing taller, feeling stronger from your core outward, and carrying a renewed sense of confidence into everything your day holds.
            </p>
          </div>
        </FadeIn>

        {/* Class List */}
        <FadeIn>
          <div style={{ marginBottom: 20 }}>
            <SectionLabel>Class Menu</SectionLabel>
          </div>
        </FadeIn>
        {classes.map((c, i) => (
          <FadeIn key={c.name} delay={i * 0.04}>
            <div style={{
              padding: "30px 0", borderBottom: "1px solid var(--sage-border)",
              borderTop: i === 0 ? "1px solid var(--sage-border)" : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8, flexWrap: "wrap" }}>
                <h4 style={{ fontFamily: "var(--serif)", fontSize: 21, fontWeight: 400, color: "var(--ink)", margin: 0 }}>{c.name}</h4>
                <Tag>{c.tag}</Tag>
              </div>
              <p style={{ fontFamily: "var(--sans)", fontSize: 14, lineHeight: 1.85, color: "var(--text-muted)", fontWeight: 300, margin: 0 }}>{c.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Pricing */}
      <div style={{ background: "var(--warm-white)", marginTop: 100, padding: "100px 24px 120px" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <SectionLabel>Investment in You</SectionLabel>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 300, color: "var(--ink)" }}>Session Pricing</h2>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 20 }}>
            {pricing.map((p, i) => (
              <FadeIn key={p.label} delay={i * 0.07}>
                <div style={{
                  padding: "44px 24px", textAlign: "center", background: "var(--canvas)",
                  border: "1px solid var(--sage-border)", borderRadius: 2,
                  transition: "all 0.5s cubic-bezier(.25,.8,.25,1)",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--sage)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 48px rgba(139,152,137,0.12)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--sage-border)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontFamily: "var(--serif)", fontSize: 38, fontWeight: 300, color: "var(--sage-dark)", marginBottom: 8 }}>{p.price}</div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--ink)", marginBottom: 2 }}>{p.label}</div>
                  <div style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--sage)", letterSpacing: 1, fontWeight: 500, marginBottom: 12 }}>{p.sub}</div>
                  <div style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--text-light)", fontWeight: 300, fontStyle: "italic" }}>{p.note}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   BEFORE YOU VISIT PAGE
   ═════════════════════════════════════════════════════════════════ */
function VisitPage() {
  const items = [
    { title: "Book Online", text: "All classes are pre-booked and paid for through our online platform. We are a cashless studio for your convenience." },
    { title: "Cancellation Policy", text: "We kindly request at least 24 hours' notice. Classes cancelled within the 24-hour window are charged at the full session rate." },
    { title: "Session Duration", text: "Each class is 50 minutes in length. The studio door is secured once class begins to maintain an uninterrupted experience." },
    { title: "Arrive Early", text: "Please arrive 5 minutes before your scheduled class. This ensures a prompt start and a moment for you to settle in." },
    { title: "What to Wear", text: "Comfortable, non-restrictive clothing is ideal. Grip socks with textured soles are required for all reformer sessions." },
    { title: "Personal Belongings", text: "We recommend leaving personal items at home or in your vehicle. Hooks are provided in the studio for jackets and small bags." },
  ];

  return (
    <section style={{ paddingTop: 150, paddingBottom: 120, background: "var(--canvas)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Preparing for Your Session</SectionLabel>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(38px, 5vw, 58px)", fontWeight: 300, color: "var(--ink)", lineHeight: 1.15, marginBottom: 20 }}>Before You Visit</h1>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2, color: "var(--text-muted)", fontWeight: 300, maxWidth: 480, margin: "0 auto" }}>
              We can't wait to welcome you. A few details to ensure your experience is seamless from the moment you arrive.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.06}>
              <div style={{
                padding: "36px 40px", background: "var(--warm-white)", borderRadius: 2,
                border: "1px solid var(--sage-border)", transition: "border-color 0.4s",
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--sage)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--sage-border)"}
              >
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 400, color: "var(--ink)", marginBottom: 12 }}>{item.title}</h3>
                <p style={{ fontFamily: "var(--sans)", fontSize: 14, lineHeight: 1.85, color: "var(--text-muted)", fontWeight: 300, margin: 0 }}>{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   SCHEDULE PAGE
   ═════════════════════════════════════════════════════════════════ */
function SchedulePage({ setPage }) {
  const days = [
    { day: "Monday", slots: [{ time: "6:00 AM", cls: "Essential Foundation", who: "Jinnie" }, { time: "9:30 AM", cls: "Intermediate Flow", who: "Danica" }, { time: "5:30 PM", cls: "Essential Flow", who: "Brianne" }] },
    { day: "Tuesday", slots: [{ time: "6:00 AM", cls: "Booty Burn", who: "Isabel" }, { time: "9:30 AM", cls: "Essential Foundation", who: "Danica" }, { time: "7:00 PM", cls: "Slow Burn Sculpt", who: "Jinnie" }] },
    { day: "Wednesday", slots: [{ time: "6:00 AM", cls: "Intermediate Foundation", who: "Brianne" }, { time: "9:30 AM", cls: "Essential Flow", who: "Danica" }, { time: "5:30 PM", cls: "Joy of Mobility", who: "Jinnie" }] },
    { day: "Thursday", slots: [{ time: "6:00 AM", cls: "Essential Flow", who: "Isabel" }, { time: "9:30 AM", cls: "Intermediate Foundation", who: "Danica" }, { time: "7:00 PM", cls: "Booty Burn", who: "Brianne" }] },
    { day: "Friday", slots: [{ time: "6:00 AM", cls: "Slow Burn Sculpt", who: "Jinnie" }, { time: "9:30 AM", cls: "Essential Foundation", who: "Danica" }] },
    { day: "Saturday", slots: [{ time: "8:00 AM", cls: "Intermediate Flow", who: "Danica" }, { time: "9:30 AM", cls: "Essential Foundation", who: "Isabel" }] },
  ];

  return (
    <section style={{ paddingTop: 150, paddingBottom: 120, background: "var(--canvas)" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Plan Your Week</SectionLabel>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(38px, 5vw, 58px)", fontWeight: 300, color: "var(--ink)", lineHeight: 1.15, marginBottom: 20 }}>Class Schedule</h1>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2, color: "var(--text-muted)", fontWeight: 300, maxWidth: 500, margin: "0 auto" }}>
              Our schedule rotates every eight weeks. All classes are 50 minutes and must be pre-booked online.
            </p>
          </div>
        </FadeIn>

        {days.map((d, di) => (
          <FadeIn key={d.day} delay={di * 0.05}>
            <div style={{ marginBottom: 44 }}>
              <h3 style={{
                fontFamily: "var(--serif)", fontSize: 22, fontWeight: 400, color: "var(--sage-dark)",
                paddingBottom: 14, borderBottom: "1.5px solid var(--sage)", marginBottom: 12, display: "inline-block",
              }}>{d.day}</h3>
              {d.slots.map((s, si) => (
                <div key={si} style={{
                  display: "grid", gridTemplateColumns: "90px 1fr auto", gap: 20, alignItems: "center",
                  padding: "13px 16px", borderRadius: 2,
                  background: si % 2 === 0 ? "var(--sage-bg)" : "transparent",
                }}>
                  <span style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ink)", fontWeight: 400, letterSpacing: 0.5 }}>{s.time}</span>
                  <span style={{ fontFamily: "var(--serif)", fontSize: 17, color: "var(--ink)" }}>{s.cls}</span>
                  <span style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--text-light)", letterSpacing: 0.5 }}>{s.who}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        ))}

        <FadeIn>
          <div style={{ textAlign: "center", marginTop: 48, paddingTop: 48, borderTop: "1px solid var(--sage-border)" }}>
            <p style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--text-muted)", marginBottom: 8, fontWeight: 300 }}>
              New clients: please start with an Introduction to Reformer session.
            </p>
            <p style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--text-muted)", marginBottom: 36, fontWeight: 300 }}>
              Contact Alysha at <span style={{ color: "var(--sage-dark)", fontWeight: 500 }}>250-667-2140</span> for availability and private bookings.
            </p>
            <Btn onClick={() => setPage("contact")}>Contact Us</Btn>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   CONTACT PAGE
   ═════════════════════════════════════════════════════════════════ */
function ContactPage() {
  const cards = [
    { title: "Visit Our Studio", line1: "Suite 202 – 891 Island Highway West", line2: "Parksville, BC" },
    { title: "Call or Text", line1: "250-667-2140", line2: "Alysha — Client Experience Director" },
    { title: "Email Us", line1: "awakenedpilatesstudio@gmail.com", line2: "" },
  ];

  return (
    <section style={{ paddingTop: 150, paddingBottom: 120, background: "var(--canvas)" }}>
      <div style={{ maxWidth: 940, margin: "0 auto", padding: "0 24px" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>We'd Love to Hear from You</SectionLabel>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(38px, 5vw, 58px)", fontWeight: 300, color: "var(--ink)", lineHeight: 1.15, marginBottom: 20 }}>Get in Touch</h1>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 2, color: "var(--text-muted)", fontWeight: 300, maxWidth: 460, margin: "0 auto" }}>
              Questions about classes, pricing, or your first visit? We're here for you—reach out anytime.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginBottom: 64 }}>
          {cards.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.1}>
              <div style={{
                padding: "52px 36px", textAlign: "center",
                background: "var(--warm-white)", border: "1px solid var(--sage-border)",
                borderRadius: 2, transition: "all 0.5s cubic-bezier(.25,.8,.25,1)",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--sage)"; e.currentTarget.style.boxShadow = "0 8px 40px rgba(139,152,137,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--sage-border)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 400, color: "var(--ink)", marginBottom: 16 }}>{c.title}</h3>
                <p style={{ fontFamily: "var(--sans)", fontSize: 14, lineHeight: 1.8, color: "var(--text-muted)", fontWeight: 300, margin: 0 }}>
                  {c.line1}{c.line2 && <><br /><span style={{ fontSize: 12, color: "var(--text-light)" }}>{c.line2}</span></>}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Map area */}
        <FadeIn>
          <div style={{
            width: "100%", padding: "64px 24px", textAlign: "center",
            background: "var(--sage-bg)", border: "1px solid var(--sage-border)", borderRadius: 2,
          }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 20, color: "var(--ink)", marginBottom: 8 }}>891 Island Highway West, Parksville</div>
            <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--text-muted)", marginBottom: 28, fontWeight: 300 }}>Suite 202 · Vancouver Island, British Columbia</div>
            <a
              href="https://maps.google.com/?q=891+Island+Hwy+West+Parksville+BC"
              target="_blank" rel="noopener noreferrer"
              style={{
                display: "inline-block", fontFamily: "var(--sans)", fontSize: 11, letterSpacing: 2.5,
                textTransform: "uppercase", color: "var(--sage-dark)", textDecoration: "none",
                padding: "13px 36px", border: "1px solid var(--sage)", borderRadius: 0,
                transition: "all 0.3s",
              }}
              onMouseEnter={e => { e.target.style.background = "var(--sage)"; e.target.style.color = "#fff"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "var(--sage-dark)"; }}
            >Open in Maps</a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   FOOTER
   ═════════════════════════════════════════════════════════════════ */
function Footer({ setPage }) {
  return (
    <footer style={{ padding: "80px 24px 36px", background: "var(--warm-white)", borderTop: "1px solid var(--sage-border)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 64 }}>
          <div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 300, color: "var(--ink)", marginBottom: 4 }}>Awakened</div>
            <div style={{ fontFamily: "var(--sans)", fontSize: 8.5, letterSpacing: 4, textTransform: "uppercase", color: "var(--sage)", fontWeight: 500, marginBottom: 20 }}>Pilates Studio</div>
            <p style={{ fontFamily: "var(--sans)", fontSize: 13, lineHeight: 1.8, color: "var(--text-muted)", fontWeight: 300 }}>
              Parksville's premier boutique reformer studio. Mindful movement, elevated.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: "var(--sans)", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--sage)", fontWeight: 500, marginBottom: 20 }}>Navigate</div>
            {[
              { k: "home", l: "Home" }, { k: "about", l: "About" }, { k: "team", l: "Our Team" },
              { k: "classes", l: "Classes & Pricing" }, { k: "schedule", l: "Schedule" }, { k: "contact", l: "Contact" },
            ].map(n => (
              <button key={n.k} onClick={() => setPage(n.k)} style={{
                display: "block", background: "none", border: "none", cursor: "pointer",
                fontFamily: "var(--sans)", fontSize: 13, color: "var(--text-muted)", fontWeight: 300,
                padding: "5px 0", transition: "color 0.3s",
              }}
                onMouseEnter={e => e.target.style.color = "var(--sage-dark)"}
                onMouseLeave={e => e.target.style.color = "var(--text-muted)"}
              >{n.l}</button>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "var(--sans)", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "var(--sage)", fontWeight: 500, marginBottom: 20 }}>Contact</div>
            <p style={{ fontFamily: "var(--sans)", fontSize: 13, lineHeight: 2.1, color: "var(--text-muted)", fontWeight: 300 }}>
              Suite 202 – 891 Island Hwy West<br />Parksville, BC<br /><br />
              250-667-2140<br />
              awakenedpilatesstudio@gmail.com
            </p>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--sage-border)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: "var(--sans)", fontSize: 11, color: "var(--text-light)", fontWeight: 300 }}>© {new Date().getFullYear()} Awakened Pilates Studio</span>
          <span style={{ fontFamily: "var(--sans)", fontSize: 11, color: "var(--text-light)", fontWeight: 300 }}>Parksville, British Columbia</span>
        </div>
      </div>
    </footer>
  );
}

/* ═════════════════════════════════════════════════════════════════
   APP SHELL
   ═════════════════════════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const nav = useCallback((p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }, []);

  const pages = {
    home: <HomePage setPage={nav} />,
    about: <AboutPage />,
    team: <TeamPage />,
    classes: <ClassesPage />,
    visit: <VisitPage />,
    schedule: <SchedulePage setPage={nav} />,
    contact: <ContactPage />,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Nunito+Sans:ital,opsz,wght@0,6..12,200..1000;1,6..12,200..1000&display=swap');

        :root {
          --canvas:       #fcfaf6;
          --warm-white:   #f6f3ed;
          --sage-bg:      #f0efe9;
          --sage-light:   #c5d1c0;
          --sage:         #8b9889;
          --sage-dark:    #5e6e5c;
          --sage-border:  rgba(139,152,137,0.22);
          --ink:          #2c2f2b;
          --text-muted:   #6b6e69;
          --text-light:   #9b9e99;
          --clay:         #c6b7a8;
          --serif:        'Libre Caslon Text', Georgia, serif;
          --sans:         'Nunito Sans', system-ui, sans-serif;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          background: var(--canvas);
          color: var(--ink);
          font-family: var(--sans);
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }
        ::selection { background: rgba(139,152,137,0.2); color: var(--ink); }

        /* Fade system */
        .ap-fade {
          opacity: 0; transform: translateY(28px);
          transition: opacity 0.85s cubic-bezier(.22,1,.36,1), transform 0.85s cubic-bezier(.22,1,.36,1);
        }
        .ap-fade.ap-visible { opacity: 1; transform: translateY(0); }

        /* Hero stagger */
        .ap-hero-label { opacity:0; animation: apUp .9s .3s forwards; }
        .ap-hero-title { opacity:0; animation: apUp .9s .55s forwards; }
        .ap-hero-title2 { opacity:0; animation: apUp .9s .7s forwards; }
        .ap-hero-sub   { opacity:0; animation: apUp .9s .95s forwards; }
        .ap-hero-cta   { opacity:0; animation: apUp .9s 1.15s forwards; }
        .ap-scroll-cue { opacity:0; animation: apFade 1s 2s forwards; }

        @keyframes apUp {
          from { opacity:0; transform:translateY(22px) }
          to   { opacity:1; transform:translateY(0) }
        }
        @keyframes apFade {
          from { opacity:0 } to { opacity:1 }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .ap-desktop-nav { display: none !important; }
          .ap-mobile-btn  { display: block !important; }
          .ap-team-card   { grid-template-columns: 1fr !important; justify-items: center; text-align: center; }
        }
        @media (min-width: 769px) {
          .ap-mobile-btn { display: none !important; }
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: var(--canvas); }
        ::-webkit-scrollbar-thumb { background: var(--sage-light); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--sage); }
      `}</style>

      <Nav page={page} setPage={nav} />
      <main>{pages[page] || <HomePage setPage={nav} />}</main>
      <Footer setPage={nav} />
    </>
  );
}
