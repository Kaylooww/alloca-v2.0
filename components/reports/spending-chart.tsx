"use client";
import { useId } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { money } from '@/lib/calculations/budget';

type Point = { name: string; spent: number; received: number };

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: readonly { payload?: Point }[]; label?: string | number }) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;
  return <div className="chart-tooltip">
    <span className="chart-tooltip-label">{label}</span>
    <span className="chart-tooltip-row"><i style={{ background: 'var(--chart-1)' }} /><strong className="num">{money(point.spent)}</strong> spent</span>
    {point.received > 0 && <span className="chart-tooltip-row"><i style={{ background: 'var(--chart-3)' }} /><strong className="num">{money(point.received)}</strong> received</span>}
  </div>;
}

// Spent is the plotted series; received is summarised above the chart and in the tooltip so one big allowance day never flattens everyday spending bars.
export function SpendingChart({ data }: { data: Point[] }) {
  const id = useId().replace(/[^\w-]/g, '');
  const spent = data.reduce((s, d) => s + d.spent, 0), received = data.reduce((s, d) => s + d.received, 0);
  const peak = data.reduce((best, d) => d.spent > best.spent ? d : best, data[0] ?? { name: '', spent: 0, received: 0 });
  return <div className="spending-chart">
    <dl className="chart-summary">
      <div><dt><i style={{ background: 'var(--chart-1)' }} />Spent</dt><dd className="num">{money(spent)}</dd></div>
      <div><dt><i style={{ background: 'var(--chart-3)' }} />Received</dt><dd className="num">{money(received)}</dd></div>
      {peak.spent > 0 && <div className="chart-peak"><dt>Busiest</dt><dd>{peak.name}</dd></div>}
    </dl>
    <div className="chart-container" role="img" aria-label={data.map(d => d.name + ': ' + money(d.spent) + ' spent').join(', ')}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: -16, right: 4, top: 8 }} barCategoryGap="22%">
          <defs>
            <linearGradient id={'spent-' + id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--chart-5)" }} />
              <stop offset="100%" style={{ stopColor: "var(--chart-1)" }} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 6" vertical={false} stroke="var(--border)" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} interval="preserveStartEnd" minTickGap={14} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} dy={8} />
          <YAxis axisLine={false} tickLine={false} width={56} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} tickFormatter={n => '₱' + (n / 100).toLocaleString('en-PH', { notation: 'compact', maximumFractionDigits: 1 })} />
          <Tooltip content={ChartTooltip} cursor={{ fill: 'var(--muted)', radius: 8 }} />
          <Bar maxBarSize={30} name="Spent" dataKey="spent" fill={`url(#spent-${id})`} radius={[6, 6, 2, 2]} activeBar={{ fill: 'var(--chart-1)' }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>;
}
