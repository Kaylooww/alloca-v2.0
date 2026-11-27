"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { money } from '@/lib/calculations/budget';

const tint = (color: string) => `color-mix(in srgb, ${color}, #e7f1ec var(--category-tint))`;

export function CategoryChart({ items }: { items: { name: string; color: string; value: number }[] }) {
  const total = items.reduce((s, c) => s + c.value, 0);
  return <div className="category-chart">
    <div className="donut-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={items.length ? items : [{ name: 'No spending yet', value: 1, color: 'var(--muted)' }]} dataKey="value" innerRadius="72%" outerRadius="94%" paddingAngle={items.length > 1 ? 3 : 0} cornerRadius={items.length > 1 ? 6 : 0} stroke="var(--card)" strokeWidth={2} isAnimationActive={false}>
            {(items.length ? items : [{ color: 'var(--muted)' }]).map((c, i) => <Cell key={i} fill={tint(c.color)} />)}
          </Pie>
          {!!items.length && <Tooltip content={({ active, payload }) => {
            const p = payload?.[0];
            if (!active || !p) return null;
            return <div className="chart-tooltip"><span className="chart-tooltip-label">{p.name}</span><span className="chart-tooltip-row"><strong className="num">{money(Number(p.value))}</strong> · {Math.round(Number(p.value) / total * 100)}%</span></div>;
          }} />}
        </PieChart>
      </ResponsiveContainer>
      <div className="donut-center"><span>Total spent</span><strong className="num">{money(total)}</strong></div>
    </div>
    <ul className="category-legend">
      {items.length ? items.map(c => <li key={c.name}>
        <span><i style={{ background: tint(c.color) }} />{c.name}</span>
        <strong className="num">{money(c.value)}<small>{Math.round(c.value / total * 100)}%</small></strong>
      </li>) : <li className="legend-empty"><p className="muted small">Your spending breakdown will appear with your first expense.</p></li>}
    </ul>
  </div>;
}
