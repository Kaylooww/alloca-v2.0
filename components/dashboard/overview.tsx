"use client";
import { ArrowUpRight, Wallet, ArrowDownLeft, PiggyBank, ShieldCheck, TriangleAlert, Sparkles, ChevronRight, CalendarDays } from 'lucide-react';
import { useBudget } from '@/hooks/use-budget';
import { PageHeader } from '@/components/shared/page-header';
import { DataGate } from '@/components/shared/data-gate';
import { TransactionDialog } from '@/components/expenses/transaction-dialog';
import { TransactionList } from '@/components/expenses/transaction-list';
import { ResetTimer } from './reset-timer';
import { AllowanceButton } from './allowance-button';
import { SpendingChart } from '@/components/reports/spending-chart';
import { CategoryChart } from '@/components/reports/category-chart';
import { GoalCard } from '@/components/savings/goal-card';
import { GoalDialog } from '@/components/savings/goal-dialog';
import { money, dateLabel, totals, cycleTransactions } from '@/lib/calculations/budget';
import { spendingAlert } from '@/services/alert-service';
import { categoryReport, weeklyReports, rangeSeries, type Range } from '@/services/report-service';
import { RangeToggle, rangeLabel } from '@/components/reports/range-toggle';
import { useState } from 'react';
import { Progress } from '@/components/ui/progress';

function OverviewContent() {
  const { data } = useBudget();
  const [trend, setTrend] = useState<Range>('1w');
  if (!data) return null;
  const tx = cycleTransactions(data.transactions, data.cycle), t = totals(tx, data.cycle.carry), alert = spendingAlert(tx, data.cycle.carry);
  const days = Math.max(1, Math.ceil((new Date(data.cycle.end).getTime() - Date.now()) / 86400000));
  const percent = t.funds > 0 ? Math.min(100, Math.max(0, (t.spent + t.saved) / t.funds * 100)) : 0;
  const prev = weeklyReports(data)[1];
  const AlertIcon = alert.level === 'warning' ? TriangleAlert : ShieldCheck;
  return <>
    <PageHeader eyebrow="A little intention goes a long way" title={'Hey ' + data.profile.name.split(' ')[0] + ', let’s make it count.'} description="A clear view of your money. More room for what matters." actions={<><TransactionDialog kind="income" /><TransactionDialog /></>} />
    <div className="week-heading">
      <span className="cycle-chip"><span className="live-dot" aria-hidden="true" /> {(data.cycle.frequency || 'weekly')} cycle <strong><CalendarDays size={14} aria-hidden="true" /> {dateLabel(data.cycle.start)} – {dateLabel(new Date(new Date(data.cycle.end).getTime() - 1).toISOString())}</strong></span>
      <ResetTimer end={data.cycle.end} />
    </div>
    <section className="stats-grid" aria-label="This cycle at a glance">
      <article className="balance-card">
        <span className="hero-motif" aria-hidden="true" />
        <div className="stat-label"><span><Wallet size={18} aria-hidden="true" /> Available to spend</span></div>
        <h2 className="num">{money(t.available)}</h2>
        <p>{t.available > 0 ? money(Math.floor(t.available / days)) + ' / day to stay on track' : 'A fresh cycle of possibilities'}</p>
        <Progress value={percent} aria-label="Percentage of cycle funds allocated" />
        <div className="balance-footer"><span>{Math.round(percent)}% allocated</span><span>{days} {days === 1 ? 'day' : 'days'} left</span></div>
        <AllowanceButton />
      </article>
      <article className="stat-card" data-tone="mint">
        <div className="stat-top"><span className="stat-icon tone-mint"><ArrowDownLeft size={20} aria-hidden="true" /></span><p>Money received</p></div>
        <h2 className="num">{money(t.income)}</h2>
        <span className="stat-note">{money(data.profile.allowance)} planned allowance</span>
        <div className="stat-divider" />
        <span className="stat-foot">{money(data.cycle.carry)} carried forward</span>
      </article>
      <article className="stat-card" data-tone="coral">
        <div className="stat-top"><span className="stat-icon tone-coral"><ArrowUpRight size={20} aria-hidden="true" /></span><p>Spent this cycle</p></div>
        <h2 className="num">{money(t.spent)}</h2>
        <span className="stat-note">{tx.filter(t => t.kind === 'expense').length} everyday purchases</span>
        <div className="stat-divider" />
        <a className="stat-foot text-link" href="/expenses">See where it went <ChevronRight size={15} aria-hidden="true" /></a>
      </article>
      <article className="stat-card" data-tone="sun">
        <div className="stat-top"><span className="stat-icon tone-sun"><PiggyBank size={20} aria-hidden="true" /></span><p>Saved this cycle</p></div>
        <h2 className="num">{money(t.saved)}</h2>
        <span className="stat-note">A little closer to your goals</span>
        <div className="stat-divider" />
        <span className="stat-foot">{data.goals.length} savings {data.goals.length === 1 ? 'goal' : 'goals'} in progress</span>
      </article>
    </section>
    <div className={'budget-alert ' + alert.level} role={alert.level === 'warning' ? 'alert' : undefined}>
      <span className="alert-icon"><AlertIcon size={18} aria-hidden="true" /></span>
      <div><strong>{alert.title}</strong><span>{alert.message}</span></div>
    </div>
    <div className="analysis-grid">
      <section className="card">
        <div className="card-heading">
          <div><h2>Your spending rhythm</h2><p className="muted small">{rangeLabel[trend]} · little purchases, a clearer picture.</p></div>
          <RangeToggle label="Spending chart range" value={trend} onChange={setTrend} />
        </div>
        <SpendingChart data={rangeSeries(data.transactions, trend)} />
        {!t.spent && <p className="chart-empty-note">Your first expense will bring this chart to life.</p>}
      </section>
      <section className="card">
        <div className="card-heading">
          <div><h2>Where it goes</h2><p className="muted small">Spending by category</p></div>
          <a className="icon-btn" href="/reports" aria-label="View full reports"><ArrowUpRight size={20} aria-hidden="true" /></a>
        </div>
        <CategoryChart items={categoryReport(data, tx)} />
      </section>
    </div>
    <div className="bottom-grid">
      <section className="card transaction-card">
        <div className="card-heading">
          <div><h2>The latest little things</h2><p className="muted small">Your recent money moves</p></div>
          <a href="/expenses" className="text-link">View all <ChevronRight size={16} aria-hidden="true" /></a>
        </div>
        <TransactionList transactions={data.transactions.slice(0, 5)} />
      </section>
      <section className="card goals-panel">
        <div className="card-heading">
          <div><h2>Dream it. Save for it.</h2><p className="muted small">Small steps toward your next big thing.</p></div>
          <Sparkles size={20} className="teal" aria-hidden="true" />
        </div>
        {data.goals.length ? data.goals.slice(0, 2).map(g => <GoalCard key={g.id} goal={g} compact />) : <div className="empty-goal">
          <span className="goal-icon"><PiggyBank size={26} aria-hidden="true" /></span>
          <h3>Something worth saving for?</h3>
          <p className="muted small">A new laptop. A weekend trip.<br />Start with a goal that feels like you.</p>
          <GoalDialog />
        </div>}
        {!!data.goals.length && <a className="goals-link text-link" href="/savings">See all savings goals <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </section>
    </div>
    {prev && <section className="weekly-summary">
      <span className="stat-icon tone-sun"><PiggyBank size={22} aria-hidden="true" /></span>
      <div><h3>Last cycle, in a little perspective</h3><p>You spent {money(prev.spent)}, moved {money(prev.saved)} into savings, and finished with {money(prev.available)} available. That balance carried forward.</p></div>
      <a href="/reports" className="text-link">Review your cycle <ArrowUpRight size={18} aria-hidden="true" /></a>
    </section>}
  </>;
}
export function Overview() { return <DataGate><OverviewContent /></DataGate>; }
