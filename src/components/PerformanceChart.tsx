import { useState } from "react";
import type { ChartRange } from "../data";
import { CHART_DATA, formatCompact } from "../data";
import { cn } from "../utils/cn";

type Metric = "views" | "interactions";

interface Point {
  x: number;
  y: number;
}

function smoothPath(points: Point[]): string {
  if (points.length < 2) return "";
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return path;
}

export function PerformanceChart({
  range,
  metric,
  height = 226,
  compact = false,
  color = "#EC5A3C",
  idPrefix = "views",
  showPrevious = true,
}: {
  range: ChartRange;
  metric: Metric;
  height?: number;
  compact?: boolean;
  color?: string;
  idPrefix?: string;
  showPrevious?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);
  const data = CHART_DATA[range];
  const values = metric === "views" ? [...data.views] : [...data.interactions];
  const previousValues = metric === "views" ? [...data.previous] : [...data.interactions].map((v) => v * 0.93);

  const W = 760;
  const H = 240;
  const left = compact ? 36 : 45;
  const right = 8;
  const top = 14;
  const bottom = 30;
  const plotW = W - left - right;
  const plotH = H - top - bottom;

  const rawMax = Math.max(...values, ...previousValues);
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawMax)));
  const max = Math.ceil(rawMax / magnitude) * magnitude * 1.04;
  const ticks = [0, 0.33, 0.66, 1];

  const toPoint = (value: number, index: number, total: number): Point => ({
    x: left + (index / Math.max(total - 1, 1)) * plotW,
    y: top + plotH - (value / max) * plotH,
  });

  const points = values.map((value, index) => toPoint(value, index, values.length));
  const previousPoints = previousValues.map((value, index) =>
    toPoint(value, index, previousValues.length),
  );
  const line = smoothPath(points);
  const previousLine = smoothPath(previousPoints);
  const area = `${line} L ${points[points.length - 1].x} ${top + plotH} L ${points[0].x} ${top + plotH} Z`;
  const activePoint = active !== null ? points[active] : null;
  const activeValue = active !== null ? values[active] : 0;
  const activePrev = active !== null ? previousValues[active] : 0;
  const delta = activePrev ? ((activeValue - activePrev) / activePrev) * 100 : 0;
  const gradientId = `chart-fill-${idPrefix}-${range}-${metric}`;

  return (
    <div className="relative w-full select-none" style={{ height }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-full w-full overflow-visible"
        role="img"
        aria-label={`Biểu đồ ${metric === "views" ? "lượt xem" : "tương tác"} trong ${data.label}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.19" />
            <stop offset="72%" stopColor={color} stopOpacity="0.03" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {ticks.map((tick, index) => {
          const y = top + plotH - tick * plotH;
          const value = tick * max;
          return (
            <g key={tick}>
              <line
                x1={left}
                x2={W - right}
                y1={y}
                y2={y}
                stroke="#ece8df"
                strokeWidth="1"
                strokeDasharray={index === 0 ? "0" : "3 5"}
              />
              <text
                x={left - 9}
                y={y + 3.5}
                textAnchor="end"
                className="fill-[#a09b91]"
                fontSize="10"
                fontWeight="500"
              >
                {tick === 0 ? "0" : formatCompact(value)}
              </text>
            </g>
          );
        })}

        {showPrevious && (
          <path
            d={previousLine}
            fill="none"
            stroke="#c4bfb4"
            strokeWidth="1.35"
            strokeDasharray="4 5"
            strokeLinecap="round"
          />
        )}

        <path d={area} fill={`url(#${gradientId})`} />
        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point, index) => {
          const xLabel = data.labels[index];
          const slot = plotW / Math.max(points.length - 1, 1);
          return (
            <g key={`${xLabel}-${index}`}>
              {active === index && (
                <>
                  <line
                    x1={point.x}
                    x2={point.x}
                    y1={top}
                    y2={top + plotH}
                    stroke="#d5cfc4"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <circle cx={point.x} cy={point.y} r="7" fill={color} opacity="0.12" />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="3.6"
                    fill="white"
                    stroke={color}
                    strokeWidth="2"
                  />
                </>
              )}
              <rect
                x={point.x - slot / 2 - 2}
                y={top}
                width={slot + 4}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                className="cursor-crosshair"
              />
              <text
                x={point.x}
                y={H - 7}
                textAnchor="middle"
                className={cn(
                  "transition-colors",
                  active === index ? "fill-ink font-semibold" : "fill-[#9d988e]",
                )}
                fontSize="10"
                fontWeight="500"
              >
                {xLabel}
              </text>
            </g>
          );
        })}

        {active === null && points.length > 0 && (
          <circle
            cx={points[points.length - 1].x}
            cy={points[points.length - 1].y}
            r="3.2"
            fill="white"
            stroke={color}
            strokeWidth="2"
          />
        )}
      </svg>

      {activePoint && active !== null && (
        <div
          className="pointer-events-none absolute z-10 w-[142px] -translate-x-1/2 rounded-xl border border-line bg-white/95 p-2.5 shadow-[0_8px_24px_rgba(33,31,27,0.13)] backdrop-blur-sm"
          style={{
            left: `clamp(72px, ${(activePoint.x / W) * 100}%, calc(100% - 72px))`,
            top: `clamp(0px, ${(activePoint.y / H) * 100 - 24}%, calc(100% - 82px))`,
          }}
        >
          <p className="text-[8px] font-semibold uppercase tracking-[1px] text-[#9b968c]">
            {data.labels[active]}
          </p>
          <p className="mt-1 text-[14px] font-bold tracking-tight text-ink">
            {formatCompact(activeValue)}
            <span className="ml-1 text-[8px] font-medium text-muted">
              {metric === "views" ? "lượt xem" : "tương tác"}
            </span>
          </p>
          <div className="mt-1 flex items-center justify-between border-t border-[#f0ece4] pt-1.5">
            <span className="text-[8px] text-muted">Kỳ trước</span>
            <span className="text-[8.5px] font-semibold text-[#7b776e]">
              {formatCompact(activePrev)}
            </span>
          </div>
          <p className="mt-0.5 text-[8px] font-semibold text-sage">
            ↑ {delta.toFixed(1).replace(".", ",")}% so với kỳ trước
          </p>
        </div>
      )}
    </div>
  );
}
