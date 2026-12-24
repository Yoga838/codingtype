import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { TestResult } from '@/types';

interface ResultScreenProps {
  result: TestResult;
  isNewBest: boolean;
  onRestart: () => void;
  onNewTest: () => void;
  onChangeLanguage: () => void;
  onOpenSettings: () => void;
}

export function ResultScreen({
  result,
  isNewBest,
  onRestart,
  onNewTest,
  onChangeLanguage,
  onOpenSettings,
}: ResultScreenProps) {
  const chartData =
    result.samples.length > 0
      ? result.samples
      : [{ second: Math.max(1, Math.round(result.elapsedSeconds)), wpm: result.netWpm, rawWpm: result.rawWpm }];

  return (
    <section
      aria-label="Test results"
      className="mx-auto flex w-full max-w-[1000px] flex-1 flex-col justify-center px-4 py-8 sm:px-8"
    >
      {/* Top Metrics */}
      <div className="mb-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="shrink-0">
          <div className="text-[56px] leading-none font-medium text-[var(--ct-accent)] tabular-nums sm:text-[64px]">
            {result.netWpm}
          </div>
          <div className="mt-2 flex items-center gap-2 text-[12px] text-[var(--ct-muted)]">
            <span>code wpm</span>
            {isNewBest && (
              <span className="rounded bg-[var(--ct-elevated)] px-1.5 py-0.5 text-[11px] text-[var(--ct-accent)]">
                pb
              </span>
            )}
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 md:max-w-[700px]">
          <StatItem label="raw wpm" value={String(result.rawWpm)} />
          <StatItem label="accuracy" value={`${result.accuracy}%`} />
          <StatItem label="consistency" value={`${result.consistency}%`} />
          <StatItem label="errors" value={String(result.errors)} />
          <StatItem label="characters" value={String(result.totalCharacters)} />
          <StatItem
            label={result.mode === 'words' ? 'time' : 'duration'}
            value={
              result.mode === 'words'
                ? `${result.elapsedSeconds}s (${result.wordCount ?? '-'}w)`
                : `${result.duration}s`
            }
          />
          <StatItem label="language" value={result.language} />
          <StatItem label="difficulty" value={result.difficulty} />
        </div>
      </div>

      {/* Performance Graph */}
      <div className="mb-10 h-[210px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
          >
            <CartesianGrid
              stroke="var(--ct-border)"
              vertical={false}
              strokeOpacity={0.7}
            />
            <XAxis
              dataKey="second"
              tickFormatter={(v) => `${v}s`}
              stroke="var(--ct-muted)"
              tick={{ fill: 'var(--ct-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              stroke="var(--ct-muted)"
              tick={{ fill: 'var(--ct-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--ct-elevated)',
                border: '1px solid var(--ct-border)',
                borderRadius: '6px',
                fontSize: '12px',
                color: 'var(--ct-text)',
              }}
              labelFormatter={(v) => `${v}s`}
            />
            <Line
              type="monotone"
              dataKey="wpm"
              name="code wpm"
              stroke="var(--ct-accent)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: 'var(--ct-accent)' }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-6">
        <button
          type="button"
          onClick={onRestart}
          className="cursor-pointer rounded-[6px] bg-[var(--ct-accent)] px-7 py-2.5 text-[14px] font-medium text-[var(--ct-bg)] transition-opacity duration-120 hover:opacity-90"
        >
          restart
        </button>
        <button
          type="button"
          onClick={onNewTest}
          className="cursor-pointer text-[14px] text-[var(--ct-secondary)] transition-colors duration-120 hover:text-[var(--ct-text)]"
        >
          new test
        </button>
        <button
          type="button"
          onClick={onChangeLanguage}
          className="cursor-pointer text-[14px] text-[var(--ct-secondary)] transition-colors duration-120 hover:text-[var(--ct-text)]"
        >
          change language
        </button>
        <button
          type="button"
          onClick={onOpenSettings}
          className="cursor-pointer text-[14px] text-[var(--ct-secondary)] transition-colors duration-120 hover:text-[var(--ct-text)]"
        >
          settings
        </button>
      </div>
    </section>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[12px] text-[var(--ct-muted)]">{label}</div>
      <div className="mt-1 text-[24px] leading-tight font-medium text-[var(--ct-text)] tabular-nums">
        {value}
      </div>
    </div>
  );
}
