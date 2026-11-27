"use client";
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { Range } from '@/services/report-service';
export const rangeLabel: Record<Range, string> = { '1w': 'Past week', '1m': 'Past month', '1y': 'Past year' };
export function RangeToggle({ value, onChange, label }: { value: Range; onChange: (r: Range) => void; label: string }) { return <ToggleGroup type="single" variant="outline" size="sm" className="range-toggle" aria-label={label} value={value} onValueChange={v => v && onChange(v as Range)}>{(['1w', '1m', '1y'] as const).map(r => <ToggleGroupItem key={r} value={r} aria-label={rangeLabel[r]}>{r.toUpperCase()}</ToggleGroupItem>)}</ToggleGroup>; }
