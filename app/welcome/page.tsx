import type { Metadata } from 'next';
import { ThemeSwitcher } from '@/components/theme/theme-switcher';
import { PublicBrand, Swoosh, BrandWedges } from '@/components/branding/auth-page';
import { ArrowRight, ArrowDownLeft, Check, CloudCheck, PiggyBank, Tags, CalendarDays, FileDown, Moon, WifiOff } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Alloca — Allowance planner for students',
  description: 'Plan your allowance, track spending, and save toward goals. Works offline and syncs when you’re back.',
};

// Sample numbers for the product preview only.
const categories = [
  { name: 'Food', spent: 520, budget: 700, color: 'var(--brand-yellow)' },
  { name: 'Transport', spent: 180, budget: 300, color: 'var(--brand-blue)' },
  { name: 'School supplies', spent: 95, budget: 200, color: 'var(--brand-coral)' },
];
// Bar heights (%) per report range; 7 bars each.
const bars = [[40, 72, 30, 55, 88, 46, 22], [62, 48, 80, 58, 70, 44, 66], [50, 64, 58, 76, 60, 84, 70]];
const peso = (n: number) => '₱' + n.toLocaleString('en-PH');

const steps = [
  { title: 'Receive your allowance', body: 'Log it when it lands. Daily, weekly or monthly — Alloca follows your cycle.' },
  { title: 'Give it a plan', body: 'Split it across categories like food, transport and school, each with its own budget.' },
  { title: 'Save toward something', body: 'Set a goal, move money into it, and watch the bar fill up.' },
  { title: 'See where it went', body: 'Reports by week, month or year show your spending patterns at a glance.' },
];

export default function Welcome() {
  return <div className="lp">
    <a className="lp-skip" href="#main">Skip to content</a>
    <header className="lp-header lp-wrap">
      <PublicBrand />
      <nav aria-label="Main" className="lp-nav">
        <a href="#how">How it works</a>
        <a href="#features">Features</a>
      </nav>
      <div className="lp-actions">
        <ThemeSwitcher compact />
        <a className="lp-login" href="/login">Log in</a>
        <a className="btn lp-btn" href="/register">Get started</a>
      </div>
    </header>

    <main id="main">
      <section className="lp-hero lp-wrap" aria-labelledby="hero-title">
        <div className="lp-hero-copy">
          <span className="lp-eyebrow" data-enter="1"><BrandWedges className="lp-eyebrow-mark" />Allowance planner for students</span>
          <h1 id="hero-title" data-enter="2">Give every money<br /><em>a purpose.</em></h1>
          <p className="lp-lead" data-enter="3">Alloca helps you plan your allowance, track what you spend, and save toward the things you want — one peso at a time.</p>
          <div className="lp-cta" data-enter="4">
            <a className="btn lp-btn lp-btn-lg" href="/register">Get started <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="btn btn-outline lp-btn lp-btn-lg" href="/login">Log in</a>
          </div>
          <p className="lp-fact" data-enter="5"><WifiOff size={16} aria-hidden="true" /> Works offline. Syncs automatically when you’re back online.</p>
        </div>

        <div className="lp-preview" role="img" aria-label="Preview of the Alloca dashboard with sample numbers: ₱1,500 weekly allowance split across food, transport and school supplies, and a savings goal.">
          <Swoosh className="lp-hero-swoosh" />
          <div className="lp-app" aria-hidden="true">
            <div className="lp-app-bar"><span>This week</span><span className="lp-chip">Sample</span></div>
            <div className="lp-balance">
              <span>Left to spend</span>
              <strong>₱705<small>.00</small></strong>
              <span className="lp-balance-sub">of ₱1,500 weekly allowance</span>
              <div className="lp-split"><i style={{ flexGrow: 520 }} /><i style={{ flexGrow: 180 }} /><i style={{ flexGrow: 95 }} /><i style={{ flexGrow: 705 }} /></div>
            </div>
            <ul className="lp-cats">
              {categories.map(c => <li key={c.name} style={{ '--c': c.color } as React.CSSProperties}>
                <span className="lp-dot" />
                <span className="lp-cat-name">{c.name}<small>{peso(c.spent)} of {peso(c.budget)}</small></span>
                <span className="lp-meter"><i style={{ width: `${(c.spent / c.budget) * 100}%` }} /></span>
              </li>)}
            </ul>
            <div className="lp-goal">
              <span className="lp-goal-icon"><PiggyBank size={18} /></span>
              <span className="lp-cat-name">New phone<small>₱3,200 of ₱8,000</small></span>
              <strong>40%</strong>
            </div>
          </div>
          <div className="lp-float lp-float-in" aria-hidden="true"><span className="lp-float-icon"><ArrowDownLeft size={16} /></span>Allowance received <strong>+₱1,500</strong></div>
          <div className="lp-float lp-float-sync" aria-hidden="true"><CloudCheck size={16} /> All changes synced</div>
        </div>
      </section>

      <section id="how" className="lp-how lp-wrap" aria-labelledby="how-title">
        <div className="lp-head">
          <span className="lp-eyebrow">How it works</span>
          <h2 id="how-title">From allowance day to “I’ve still got some left.”</h2>
        </div>
        <ol className="lp-steps">
          {steps.map((s, i) => <li key={s.title} className="lp-step">
            <div className="lp-step-visual" aria-hidden="true">
              {i === 0 && <div className="lp-cycles"><span>Daily</span><span className="on">Weekly</span><span>Monthly</span><b>+₱1,500</b></div>}
              {i === 1 && <div className="lp-alloc"><BrandWedges /><ul><li>Food</li><li>Transport</li><li>School</li></ul></div>}
              {i === 2 && <div className="lp-goalbar"><span>New phone</span><span className="lp-meter"><i style={{ width: '40%' }} /></span><small>₱3,200 / ₱8,000</small></div>}
              {i === 3 && <div className="lp-mini-bars">{bars[0].map((h, j) => <i key={j} style={{ height: `${h}%` }} />)}</div>}
            </div>
            <span className="lp-step-num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>)}
        </ol>
      </section>

      <section className="lp-reports lp-wrap" aria-labelledby="reports-title">
        <div className="lp-reports-copy">
          <span className="lp-eyebrow">Reports</span>
          <h2 id="reports-title">One week, one month, one year.</h2>
          <p>Switch views to see how your spending moves over time — and export it as CSV whenever you want your own copy.</p>
          <ul className="lp-ticks">
            <li><Check size={16} aria-hidden="true" />Spending by category</li>
            <li><Check size={16} aria-hidden="true" />1W, 1M and 1Y ranges</li>
            <li><Check size={16} aria-hidden="true" />CSV export</li>
          </ul>
        </div>
        {/* CSS-only range toggle: native radios drive the bar heights. */}
        <div className="lp-report">
          <div className="lp-report-top">
            <div>
              <span className="lp-muted">Total spent · sample</span>
              <strong className="lp-total" aria-live="polite"><span data-r="0">₱1,240</span><span data-r="1">₱5,310</span><span data-r="2">₱61,900</span></strong>
            </div>
            <fieldset className="lp-range">
              <legend className="sr-only">Report range</legend>
              {['1W', '1M', '1Y'].map((r, i) => <label key={r}><input type="radio" name="lp-range" value={r} defaultChecked={i === 0} />{r}</label>)}
            </fieldset>
          </div>
          <div className="lp-chart" aria-hidden="true">
            {bars[0].map((_, j) => <i key={j} style={{ '--h0': `${bars[0][j]}%`, '--h1': `${bars[1][j]}%`, '--h2': `${bars[2][j]}%` } as React.CSSProperties} />)}
          </div>
          <div className="lp-report-foot"><span className="lp-muted">Sample data</span><span className="lp-export"><FileDown size={16} aria-hidden="true" />Export CSV</span></div>
        </div>
      </section>

      <section id="features" className="lp-features lp-wrap" aria-labelledby="features-title">
        <div className="lp-head">
          <span className="lp-eyebrow">Features</span>
          <h2 id="features-title">Everything your allowance needs. Nothing it doesn’t.</h2>
        </div>
        <div className="lp-bento">
          <article className="lp-tile lp-tile-wide lp-tile-dark">
            <WifiOff size={22} aria-hidden="true" />
            <h3>Offline-first, sync built in</h3>
            <p>Install Alloca on your phone like an app. Log expenses with no signal; your changes sync automatically once you’re online.</p>
            <div className="lp-sync" aria-hidden="true"><span>3 changes saved on this device</span><ArrowRight size={16} /><span className="ok"><CloudCheck size={16} />Synced</span></div>
          </article>
          <article className="lp-tile"><PiggyBank size={22} aria-hidden="true" /><h3>Savings goals</h3><p>Name it, set a target, and track progress as you set money aside.</p></article>
          <article className="lp-tile"><Tags size={22} aria-hidden="true" /><h3>Category budgets</h3><p>Give food, transport and everything else a limit, and see what’s left in each.</p></article>
          <article className="lp-tile"><CalendarDays size={22} aria-hidden="true" /><h3>Your allowance cycle</h3><p>Daily, weekly or monthly — set it to match how you actually receive your allowance.</p></article>
          <article className="lp-tile"><FileDown size={22} aria-hidden="true" /><h3>Reports and CSV export</h3><p>Weekly, monthly and yearly views, plus a CSV file you can open anywhere.</p></article>
          <article className="lp-tile lp-tile-theme"><Moon size={22} aria-hidden="true" /><h3>Light or dark</h3><p>Pick a theme or follow your device. Easy on the eyes during late-night study.</p><span className="lp-theme-swatch" aria-hidden="true"><i /><i /></span></article>
        </div>
      </section>

      <section className="lp-close" aria-labelledby="close-title">
        <div className="lp-wrap lp-close-inner">
          <Swoosh className="lp-close-swoosh" />
          <BrandWedges className="lp-close-wedges" />
          <h2 id="close-title">Your next allowance is a fresh start.</h2>
          <p>Set up your plan in a few minutes. Any email you can verify works.</p>
          <div className="lp-cta">
            <a className="btn lp-btn lp-btn-lg lp-btn-light" href="/register">Create your account <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="lp-close-link" href="/login">I already have one</a>
          </div>
        </div>
      </section>
    </main>

    <footer className="lp-footer lp-wrap">
      <PublicBrand />
      <span>Give every money a purpose.</span>
      <nav aria-label="Footer"><a href="/login">Log in</a><a href="/register">Create account</a></nav>
      <ThemeSwitcher compact />
    </footer>
  </div>;
}
