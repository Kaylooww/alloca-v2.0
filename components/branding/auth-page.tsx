import { ThemeSwitcher } from '@/components/theme/theme-switcher';
import { AllocaLogo } from './alloca-logo';
import { AllocaWordmark } from './alloca-wordmark';
import { Check } from 'lucide-react';
import { AuthForm } from '@/components/auth/auth-form';
import { authConfigured } from '@/lib/auth/config';

/** Logo + wordmark linking to the public landing page (BrandHeader links into the app). */
export function PublicBrand() {
  return <a className="brand lp-brand" href="/welcome" aria-label="Alloca home"><AllocaLogo size={38} /><AllocaWordmark /></a>;
}

/** The mint swoosh from the logo, drawn as a stroke. Decorative. */
export function Swoosh({ className = '' }: { className?: string }) {
  return <svg className={`lp-swoosh ${className}`} viewBox="0 0 480 160" fill="none" aria-hidden="true" focusable="false">
    <path pathLength={1} d="M12 140C120 46 292 12 468 70" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
  </svg>;
}

/** The half-pie of allocation wedges from the logo: yellow, blue, coral. Decorative. */
export function BrandWedges({ className = '' }: { className?: string }) {
  return <svg className={`lp-wedges ${className}`} viewBox="0 0 120 64" aria-hidden="true" focusable="false">
    <path d="M60 60L10 60A50 50 0 0 1 35 16.7Z" fill="var(--brand-yellow)" />
    <path d="M60 60L35 16.7A50 50 0 0 1 85 16.7Z" fill="var(--brand-blue)" />
    <path d="M60 60L85 16.7A50 50 0 0 1 110 60Z" fill="var(--brand-coral)" />
  </svg>;
}

/** Split layout shared by login, register, forgot-password and verify-email. */
export function AuthShell({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children: React.ReactNode }) {
  return <main className="au">
    <section className="au-story" aria-label="About Alloca">
      <PublicBrand />
      <div className="au-story-body">
        <h1>Give every money<br /><em>a purpose.</em></h1>
        <p>Plan your allowance, track what you spend, and save toward something you care about.</p>
        <ul className="au-checks">
          {['Daily, weekly or monthly allowance', 'Category budgets and savings goals', 'Works offline, syncs when you’re back'].map(s => <li key={s}><Check size={16} aria-hidden="true" />{s}</li>)}
        </ul>
      </div>
      <div className="au-card" aria-hidden="true">
        <span>Left this week</span>
        <strong>₱1,500<small>.00</small></strong>
        <div className="lp-split"><i style={{ flexGrow: 50 }} /><i style={{ flexGrow: 25 }} /><i style={{ flexGrow: 15 }} /><i style={{ flexGrow: 10 }} /></div>
      </div>
      <Swoosh className="au-swoosh" />
      <BrandWedges className="au-wedges" />
    </section>
    <section className="au-panel">
      <div className="au-top"><ThemeSwitcher compact /></div>
      <div className="au-box">
        <span className="au-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p className="au-lead">{lead}</p>
        {children}
      </div>
      <a className="au-back text-link" href="/welcome">← Back to Alloca</a>
    </section>
  </main>;
}

export function AuthPage({ register = false }: { register?: boolean }) {
  return <AuthShell
    eyebrow={register ? 'Create your account' : 'Log in'}
    title={register ? 'Start your Alloca plan.' : 'Welcome back.'}
    lead={register ? 'Use any email address you can verify. No school account needed.' : 'Log in to pick up right where you left off.'}>
    {authConfigured() ? <AuthForm register={register} /> : <p className="form-error">Email authentication needs setup. Add your Supabase settings from .env.example, then restart the app. See DEPLOYMENT.md.</p>}
    <p className="au-switch">{register ? 'Already have an account?' : 'New to Alloca?'} <a className="text-link" href={register ? '/login' : '/register'}>{register ? 'Log in' : 'Create an account'}</a></p>
  </AuthShell>;
}
