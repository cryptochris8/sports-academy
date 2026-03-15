import { TeacherResources } from './components/TeacherResources'

function App() {
  return (
    <div className="relative">
      <Bubbles />
      <Nav />
      <Hero />
      <Stats />
      <GameShowcase />
      <HowItWorks />
      <Education />
      <ForParents />
      <TeacherResources />
      <CallToAction />
      <Footer />
    </div>
  )
}

/* ─── Floating Bubbles Background ─── */
function Bubbles() {
  const bubbles = [
    { size: 40, left: '5%', delay: '0s', duration: '8s' },
    { size: 25, left: '15%', delay: '2s', duration: '10s' },
    { size: 60, left: '25%', delay: '4s', duration: '12s' },
    { size: 30, left: '35%', delay: '1s', duration: '9s' },
    { size: 50, left: '50%', delay: '3s', duration: '11s' },
    { size: 20, left: '60%', delay: '5s', duration: '7s' },
    { size: 45, left: '72%', delay: '0.5s', duration: '10s' },
    { size: 35, left: '82%', delay: '3.5s', duration: '8s' },
    { size: 55, left: '90%', delay: '1.5s', duration: '13s' },
    { size: 22, left: '45%', delay: '6s', duration: '9s' },
    { size: 38, left: '8%', delay: '7s', duration: '11s' },
    { size: 28, left: '68%', delay: '4.5s', duration: '8s' },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map((b, i) => (
        <div
          key={i}
          className="bubble"
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            bottom: '-10%',
            animation: `bubbleRise ${b.duration} ease-in ${b.delay} infinite`,
          }}
        />
      ))}
    </div>
  )
}

/* ─── Sticky Navigation ─── */
function Nav() {
  return (
    <nav className="nav-glass fixed top-0 left-0 right-0 z-50 px-6 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.jpg" alt="Logo" className="w-10 h-10 rounded-full" />
          <span className="font-bold text-lg hidden sm:inline">Sports Academy</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#games" className="hover:text-yellow-300 transition-colors">Games</a>
          <a href="#how-it-works" className="hover:text-yellow-300 transition-colors">How It Works</a>
          <a href="#education" className="hover:text-yellow-300 transition-colors">Education</a>
          <a href="#parents" className="hover:text-yellow-300 transition-colors">For Parents</a>
          <a href="#teachers" className="hover:text-yellow-300 transition-colors">Teachers</a>
        </div>
        <a href="#play" className="glow-btn !py-2 !px-5 !text-sm">
          Play Now
        </a>
      </div>
    </nav>
  )
}

/* ─── Hero Section ─── */
function Hero() {
  const floatingIcons = [
    { emoji: '\u{1F3C0}', top: '15%', left: '8%', anim: 'animate-float' },
    { emoji: '\u{26BD}', top: '20%', right: '10%', anim: 'animate-float-delayed' },
    { emoji: '\u{1F3C8}', bottom: '25%', left: '12%', anim: 'animate-float-slow' },
    { emoji: '\u{1F3B3}', top: '35%', right: '8%', anim: 'animate-float-slower' },
    { emoji: '\u{26F3}', bottom: '20%', right: '15%', anim: 'animate-float' },
    { emoji: '\u{1F3AF}', top: '60%', left: '5%', anim: 'animate-float-delayed' },
    { emoji: '\u{2B50}', top: '10%', left: '45%', anim: 'animate-wiggle' },
    { emoji: '\u{1F36C}', bottom: '15%', left: '40%', anim: 'animate-float-slow' },
    { emoji: '\u{1F388}', top: '25%', left: '30%', anim: 'animate-float-slower' },
    { emoji: '\u{1F389}', bottom: '30%', right: '25%', anim: 'animate-float-delayed' },
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
      {/* Decorative translucent circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-white/[0.04]" />
        <div className="absolute top-1/3 right-10 w-40 h-40 rounded-full bg-white/[0.05]" />
        <div className="absolute bottom-1/4 left-16 w-52 h-52 rounded-full bg-white/[0.03]" />
      </div>

      {/* Floating sports + fun icons */}
      {floatingIcons.map((icon, i) => (
        <div
          key={i}
          className={`absolute text-3xl md:text-4xl opacity-20 pointer-events-none ${icon.anim}`}
          style={{ top: icon.top, left: icon.left, right: icon.right, bottom: icon.bottom }}
        >
          {icon.emoji}
        </div>
      ))}

      {/* Logo */}
      <img
        src="/logo.jpg"
        alt="Athlete Domains Sports Academy"
        className="w-28 h-28 md:w-36 md:h-36 rounded-3xl shadow-2xl mb-6 animate-pop"
      />

      {/* Title */}
      <h1 className="gradient-text text-5xl md:text-7xl font-extrabold mb-2 tracking-tight">
        Athlete Domains
      </h1>
      <h2 className="text-2xl md:text-4xl font-bold text-white/90 mb-4">
        Sports Academy
      </h2>

      {/* Subtitle */}
      <p className="text-lg md:text-xl text-white/75 max-w-2xl mb-10 leading-relaxed">
        Fun 3D sports mini-games with built-in learning for young athletes ages 6-8.
        Play, score, and get smarter with every game!
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4">
        <a href="#play" className="glow-btn text-lg">
          Play Now
        </a>
        <a href="#games" className="glow-btn-secondary text-lg">
          Explore Games
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce opacity-50">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  )
}

/* ─── Stats Bar ─── */
function Stats() {
  const stats = [
    { value: '6', label: 'Sports', emoji: '\u{1F3C6}' },
    { value: '360+', label: 'Quiz Questions', emoji: '\u{1F4DA}' },
    { value: '3', label: 'Difficulty Levels', emoji: '\u{1F4AA}' },
    { value: '\u{221E}', label: 'Fun', emoji: '\u{1F389}' },
  ]

  return (
    <section className="relative z-10 py-16 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="glass-card p-6 text-center animate-fade-in-up"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="text-3xl mb-2">{stat.emoji}</div>
            <div className="text-3xl md:text-4xl font-extrabold mb-1">{stat.value}</div>
            <div className="text-sm text-white/70 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── Game Showcase ─── */
function GameShowcase() {
  const games = [
    {
      name: 'Basketball',
      emoji: '\u{1F3C0}',
      desc: 'Shoot hoops with realistic physics. Swish, backboard, or rim — every shot counts!',
      color: '#FF6B35',
      cardClass: 'game-card-basketball',
    },
    {
      name: 'Soccer',
      emoji: '\u{26BD}',
      desc: 'Take on the goalkeeper with power kicks. Can you score past the AI keeper?',
      color: '#4CAF50',
      cardClass: 'game-card-soccer',
    },
    {
      name: 'Bowling',
      emoji: '\u{1F3B3}',
      desc: 'Roll strikes and spares! Control your power, position, and spin.',
      color: '#2196F3',
      cardClass: 'game-card-bowling',
    },
    {
      name: 'Mini-Golf',
      emoji: '\u{26F3}',
      desc: '9 holes across safari, space, and underwater courses. Watch out for water hazards!',
      color: '#9C27B0',
      cardClass: 'game-card-minigolf',
    },
    {
      name: 'Archery',
      emoji: '\u{1F3AF}',
      desc: 'Aim your bow at moving animal targets in an enchanted forest setting.',
      color: '#E74C3C',
      cardClass: 'game-card-archery',
    },
    {
      name: 'Football',
      emoji: '\u{1F3C8}',
      desc: 'Throw touchdowns past defenders! Charge your power and hit moving receivers.',
      color: '#FFD700',
      cardClass: 'game-card-football',
    },
  ]

  return (
    <section id="games" className="relative z-10 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-3">
          Choose Your Sport
        </h2>
        <p className="text-center text-white/60 mb-12 text-lg">
          Six exciting 3D games, each with unique gameplay and challenges
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, i) => (
            <div
              key={i}
              className={`glass-card p-8 cursor-default ${game.cardClass}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{game.emoji}</div>
              <h3 className="text-xl font-bold mb-2">{game.name}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{game.desc}</p>
              <div
                className="mt-4 h-1 w-16 rounded-full"
                style={{ background: game.color }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── How It Works ─── */
function HowItWorks() {
  const steps = [
    {
      num: '1',
      title: 'Pick Your Sport',
      desc: 'Explore the open world hub and talk to sport NPCs, or jump straight into any game.',
      emoji: '\u{1F3AE}',
    },
    {
      num: '2',
      title: 'Play & Score',
      desc: 'Compete with 3D physics-based gameplay. Earn points, build streaks, and chase high scores.',
      emoji: '\u{1F3C6}',
    },
    {
      num: '3',
      title: 'Learn & Level Up',
      desc: 'Answer adaptive math, spelling, and trivia quizzes to unlock bonuses and earn stars.',
      emoji: '\u{2B50}',
    },
  ]

  return (
    <section id="how-it-works" className="relative z-10 py-20 px-6 section-gradient-alt">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-3">
          How It Works
        </h2>
        <p className="text-center text-white/60 mb-14 text-lg">
          Three simple steps to sports and learning fun
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="flex justify-center mb-5">
                <div className="step-circle">{step.num}</div>
              </div>
              <div className="text-4xl mb-3">{step.emoji}</div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute">
                  {/* Visual connector handled by spacing */}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Education Feature ─── */
function Education() {
  const features = [
    { emoji: '\u{2795}', label: 'Adaptive Math', desc: 'Addition, subtraction, and multiplication scaled to skill level' },
    { emoji: '\u{1F524}', label: 'Spelling Challenges', desc: '40+ age-appropriate words with increasing difficulty' },
    { emoji: '\u{1F4A1}', label: 'Fun Trivia', desc: 'Sports facts, science, and general knowledge questions' },
    { emoji: '\u{1F4CA}', label: 'Progress Tracking', desc: 'Adaptive difficulty that grows with your child' },
  ]

  return (
    <section id="education" className="relative z-10 py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left — description */}
        <div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            Learning Built Into Every Game
          </h2>
          <p className="text-white/70 text-lg mb-8 leading-relaxed">
            Every few plays, a quiz pops up with questions tailored to your child's level.
            Get it right and earn in-game bonuses like power shots and speed boosts!
          </p>

          <div className="space-y-4">
            {features.map((f, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="text-2xl mt-1">{f.emoji}</div>
                <div>
                  <div className="font-bold text-sm">{f.label}</div>
                  <div className="text-white/60 text-sm">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — mock quiz card */}
        <div className="glass-card p-8 hover:transform-none">
          <div className="text-sm font-bold text-white/50 uppercase tracking-widest mb-4">
            Sample Quiz
          </div>
          <div className="text-2xl font-bold mb-6">What is 7 + 5?</div>
          <div className="grid grid-cols-2 gap-3">
            {['10', '12', '11', '13'].map((answer, i) => (
              <div
                key={i}
                className={`rounded-xl py-3 px-4 text-center font-bold cursor-default transition-all ${
                  i === 1
                    ? 'bg-emerald/30 border-2 border-emerald text-white shadow-lg shadow-emerald/20'
                    : 'bg-white/10 border-2 border-white/10 text-white/70'
                }`}
              >
                {answer}
                {i === 1 && <span className="ml-2">\u2713</span>}
              </div>
            ))}
          </div>
          <div className="mt-4 text-emerald text-sm font-bold flex items-center gap-2">
            <span className="text-lg">{'\u{1F389}'}</span> Correct! You earned a Power Shot!
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── For Parents ─── */
function ForParents() {
  const checks = [
    'Age-appropriate content designed for kids 6-8',
    'No ads, no in-app purchases, no data collection',
    'Adaptive difficulty that matches your child\'s skill',
    'Educational quizzes woven into every game',
    'Progress tracking with star ratings',
    'Safe, browser-based — nothing to install',
  ]

  return (
    <section id="parents" className="relative z-10 py-20 px-6 section-gradient-alt">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-5xl mb-4">{'\u{1F46A}'}</div>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
          Made for Kids, Trusted by Parents
        </h2>
        <p className="text-white/70 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
          We built Athlete Domains Sports Academy to combine the joy of sports with
          real educational value — in a safe, fun environment your kids will love.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
          {checks.map((check, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="text-emerald text-lg mt-0.5">\u2705</div>
              <div className="text-sm text-white/80">{check}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Call to Action ─── */
function CallToAction() {
  return (
    <section id="play" className="relative z-10 py-24 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        {/* Fun decorative elements */}
        <div className="flex justify-center gap-3 text-4xl mb-6 opacity-60">
          {['\u{1F3C0}', '\u{26BD}', '\u{1F3B3}', '\u{26F3}', '\u{1F3AF}', '\u{1F3C8}'].map((e, i) => (
            <span key={i} className="animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
              {e}
            </span>
          ))}
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
          Ready to Play?
        </h2>
        <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
          Jump into the action and start your sports academy journey today.
          No downloads, no sign-ups — just click and play!
        </p>

        <a
          href="https://play.athletedomainsedu.com"
          className="glow-btn text-xl animate-pulse-glow inline-block"
        >
          Launch Sports Academy
        </a>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="relative z-10 py-12 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img src="/logo.jpg" alt="Logo" className="w-8 h-8 rounded-full" />
            <span className="font-bold">Athlete Domains Sports Academy</span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed">
            Fun 3D sports mini-games with built-in learning for young athletes.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <div className="font-bold text-sm mb-3 uppercase tracking-widest text-white/40">
            Quick Links
          </div>
          <div className="space-y-2 text-sm">
            <a href="#games" className="block text-white/60 hover:text-white transition-colors">Games</a>
            <a href="#how-it-works" className="block text-white/60 hover:text-white transition-colors">How It Works</a>
            <a href="#education" className="block text-white/60 hover:text-white transition-colors">Education</a>
            <a href="#parents" className="block text-white/60 hover:text-white transition-colors">For Parents</a>
            <a href="#teachers" className="block text-white/60 hover:text-white transition-colors">For Teachers</a>
          </div>
        </div>

        {/* About */}
        <div>
          <div className="font-bold text-sm mb-3 uppercase tracking-widest text-white/40">
            About
          </div>
          <p className="text-white/50 text-sm leading-relaxed">
            Athlete Domains Sports Academy is a product of Athlete Domains LLC.
            Building fun, educational gaming experiences for young athletes.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/10 text-center text-white/30 text-xs">
        &copy; {new Date().getFullYear()} Athlete Domains LLC. All rights reserved.
      </div>
    </footer>
  )
}

export default App
